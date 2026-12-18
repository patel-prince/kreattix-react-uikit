import { useEffect, useRef, useState } from "react";

export type FormRuleType = "email" | "url" | "phone" | "number" | "integer";

export interface FormRule {
  required?: boolean;
  type?: FormRuleType;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: unknown) => string | undefined | Promise<void>;
}

export interface FormErrorField {
  name: string;
  errors: string[];
}

export interface FormFinishFailedInfo<T = Record<string, unknown>> {
  values: Partial<T>;
  errorFields: FormErrorField[];
}

export interface FormInstance<T = Record<string, unknown>> {
  getFieldValue: (name: string) => unknown;
  getFieldsValue: () => Partial<T>;
  setFieldValue: (name: string, value: unknown) => void;
  setFieldsValue: (values: Partial<T>) => void;
  resetFields: (names?: string[]) => void;
  validateFields: (names?: string[]) => Promise<T>;
  getFieldError: (name: string) => string[];
  isFieldsTouched: () => boolean;
  submit: () => void;
  /** @internal */
  _subscribe: (listener: () => void) => () => void;
  /** @internal */
  _registerField: (name: string, rules?: FormRule[]) => () => void;
  /** @internal */
  _setInitialValues: (values?: Partial<T>) => void;
  /** @internal */
  _setCallbacks: (cbs: {
    onFinish?: (values: T) => void;
    onFinishFailed?: (info: FormFinishFailedInfo<T>) => void;
    onValuesChange?: (changed: Partial<T>, all: Partial<T>) => void;
  }) => void;
}

function getByPath(obj: Record<string, unknown>, path: string): unknown {
  if (!path.includes(".")) return obj[path];
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[key];
    return undefined;
  }, obj);
}

function setByPath(
  obj: Record<string, unknown>,
  path: string,
  value: unknown,
): Record<string, unknown> {
  if (!path.includes(".")) return { ...obj, [path]: value };
  const keys = path.split(".");
  const clone: Record<string, unknown> = Array.isArray(obj)
    ? ([...obj] as unknown as Record<string, unknown>)
    : { ...obj };
  let cur: Record<string, unknown> = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    const nextKey = keys[i + 1];
    const isNextIndex = /^\d+$/.test(nextKey);
    const existing = cur[k];
    const nextObj =
      existing && typeof existing === "object"
        ? Array.isArray(existing)
          ? ([...existing] as unknown as Record<string, unknown>)
          : { ...(existing as Record<string, unknown>) }
        : isNextIndex
          ? ([] as unknown as Record<string, unknown>)
          : {};
    cur[k] = nextObj;
    cur = nextObj;
  }
  cur[keys[keys.length - 1]] = value;
  return clone;
}

const TYPE_VALIDATORS: Record<FormRuleType, (val: string) => boolean> = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  url: (v) => {
    try {
      new URL(v);
      return true;
    } catch {
      return false;
    }
  },
  phone: (v) => /^\+?[\d\s\-()]{7,20}$/.test(v),
  number: (v) => !Number.isNaN(Number(v)) && v.trim() !== "",
  integer: (v) => /^-?\d+$/.test(v.trim()),
};

async function runRules(value: unknown, rules: FormRule[], name: string): Promise<string[]> {
  const errors: string[] = [];
  for (const rule of rules) {
    if (rule.required) {
      const empty =
        value === undefined ||
        value === null ||
        value === "" ||
        value === false ||
        (Array.isArray(value) && value.length === 0);
      if (empty) {
        errors.push(rule.message ?? `${name} is required`);
        continue;
      }
    }
    if (rule.type && typeof value === "string" && value !== "") {
      if (!TYPE_VALIDATORS[rule.type](value)) {
        errors.push(rule.message ?? `${name} is not a valid ${rule.type}`);
      }
    }
    if (rule.min !== undefined && typeof value === "string" && value.length < rule.min) {
      errors.push(rule.message ?? `${name} must be at least ${rule.min} characters`);
    }
    if (rule.max !== undefined && typeof value === "string" && value.length > rule.max) {
      errors.push(rule.message ?? `${name} must be at most ${rule.max} characters`);
    }
    if (rule.pattern && typeof value === "string") {
      const pattern = new RegExp(rule.pattern.source, rule.pattern.flags);
      if (!pattern.test(value)) {
        errors.push(rule.message ?? `${name} is invalid`);
      }
    }
    if (rule.validator) {
      try {
        const res = await rule.validator(value);
        if (typeof res === "string" && res) errors.push(res);
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }
  }
  return errors;
}

export function createFormStore<T = Record<string, unknown>>(): FormInstance<T> {
  let values: Record<string, unknown> = {};
  let initialValues: Record<string, unknown> = {};
  let errors: Record<string, string[]> = {};
  let touched = false;
  const fieldRules = new Map<string, FormRule[]>();
  const listeners = new Set<() => void>();
  let callbacks: {
    onFinish?: (values: T) => void;
    onFinishFailed?: (info: FormFinishFailedInfo<T>) => void;
    onValuesChange?: (changed: Partial<T>, all: Partial<T>) => void;
  } = {};

  const notify = () => {
    listeners.forEach((l) => l());
  };

  const store: FormInstance<T> = {
    getFieldValue: (name) => getByPath(values, name),
    getFieldsValue: () => ({ ...values }) as Partial<T>,
    setFieldValue: (name, value) => {
      touched = true;
      values = setByPath(values, name, value);
      if (errors[name]) {
        const nextErrors = { ...errors };
        delete nextErrors[name];
        errors = nextErrors;
      }
      callbacks.onValuesChange?.({ [name]: value } as Partial<T>, { ...values } as Partial<T>);
      notify();
    },
    setFieldsValue: (next) => {
      touched = true;
      values = { ...values, ...(next as Record<string, unknown>) };
      callbacks.onValuesChange?.(next, { ...values } as Partial<T>);
      notify();
    },
    resetFields: (names) => {
      if (names && names.length > 0) {
        names.forEach((n) => {
          values = setByPath(values, n, getByPath(initialValues, n));
          delete errors[n];
        });
      } else {
        values = { ...initialValues };
        errors = {};
        touched = false;
      }
      notify();
    },
    validateFields: async (names) => {
      const targetNames = names ?? Array.from(fieldRules.keys());
      const nextErrors: Record<string, string[]> = { ...errors };
      const errorFields: FormErrorField[] = [];

      for (const name of targetNames) {
        const rules = fieldRules.get(name);
        if (!rules || rules.length === 0) continue;
        const fieldErrs = await runRules(getByPath(values, name), rules, name);
        if (fieldErrs.length > 0) {
          nextErrors[name] = fieldErrs;
          errorFields.push({ name, errors: fieldErrs });
        } else {
          delete nextErrors[name];
        }
      }

      errors = nextErrors;
      notify();

      if (errorFields.length > 0) {
        const info: FormFinishFailedInfo<T> = {
          values: { ...values } as Partial<T>,
          errorFields,
        };
        throw info;
      }
      return { ...values } as T;
    },
    getFieldError: (name) => errors[name] ?? [],
    isFieldsTouched: () => touched,
    submit: () => {
      void store.validateFields().then(
        (vals) => callbacks.onFinish?.(vals),
        (info: FormFinishFailedInfo<T>) => callbacks.onFinishFailed?.(info),
      );
    },
    _subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    _registerField: (name, rules) => {
      if (rules) fieldRules.set(name, rules);
      return () => {
        fieldRules.delete(name);
      };
    },
    _setInitialValues: (init) => {
      if (!init) return;
      initialValues = { ...(init as Record<string, unknown>) };
      if (!touched && Object.keys(values).length === 0) {
        values = { ...initialValues };
      }
    },
    _setCallbacks: (cbs) => {
      callbacks = cbs;
    },
  };

  return store;
}

export function useForm<T = Record<string, unknown>>(form?: FormInstance<T>): [FormInstance<T>] {
  const ref = useRef<FormInstance<T> | null>(null);
  if (!ref.current) {
    ref.current = form ?? createFormStore<T>();
  }
  return [ref.current];
}

export function useForceUpdate() {
  const [, setTick] = useState(0);
  return () => setTick((t) => t + 1);
}

export function useWatch<T = unknown>(
  name: string,
  form: FormInstance<Record<string, unknown>>,
): T | undefined {
  const forceUpdate = useForceUpdate();
  useEffect(() => form._subscribe(forceUpdate), [form]);
  return form.getFieldValue(name) as T | undefined;
}
