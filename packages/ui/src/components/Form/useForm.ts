import { useCallback, useRef, useState, useSyncExternalStore } from "react";

export type FormRuleType = "email" | "url" | "phone" | "number" | "integer";

export interface FormRule {
  required?: boolean;
  type?: FormRuleType;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: unknown) => string | undefined | void | Promise<string | undefined | void>;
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
  _registerListDefault: (name: string, value: unknown[]) => () => void;
  /** @internal */
  _setCallbacks: (cbs: {
    onFinish?: (values: T) => void;
    onFinishFailed?: (info: FormFinishFailedInfo<T>) => void;
    onValuesChange?: (changed: Partial<T>, all: Partial<T>) => void;
  }) => void;
}

function isSafePath(path: string) {
  return path
    .split(".")
    .every((key) => key && !["__proto__", "prototype", "constructor"].includes(key));
}

function getByPath(obj: Record<string, unknown>, path: string): unknown {
  if (!isSafePath(path)) return undefined;
  if (!path.includes("."))
    return Object.prototype.hasOwnProperty.call(obj, path) ? obj[path] : undefined;
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && Object.prototype.hasOwnProperty.call(acc, key))
      return (acc as Record<string, unknown>)[key];
    return undefined;
  }, obj);
}

function setByPath(
  obj: Record<string, unknown>,
  path: string,
  value: unknown,
): Record<string, unknown> {
  if (!isSafePath(path)) throw new TypeError("Invalid field name");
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
  number: (v) => Number.isFinite(Number(v)) && v.trim() !== "",
  integer: (v) => /^-?\d+$/.test(v.trim()),
};

async function runRules(value: unknown, rules: FormRule[], name: string): Promise<string[]> {
  const errors: string[] = [];
  for (const rule of rules) {
    const empty =
      value === undefined ||
      value === null ||
      value === "" ||
      value === false ||
      (Array.isArray(value) && value.length === 0);
    if (rule.required && empty) {
      errors.push(rule.message ?? name + " is required");
      continue;
    }
    if (!empty && rule.type) {
      const valid =
        typeof value === "number"
          ? rule.type === "number"
            ? Number.isFinite(value)
            : rule.type === "integer" && Number.isInteger(value)
          : typeof value === "string" && TYPE_VALIDATORS[rule.type](value);
      if (!valid) errors.push(rule.message ?? name + " is not a valid " + rule.type);
    }
    const measure =
      typeof value === "number"
        ? value
        : typeof value === "string" || Array.isArray(value)
          ? value.length
          : undefined;
    const unit = typeof value === "number" ? "" : Array.isArray(value) ? " items" : " characters";
    if (!empty && rule.min !== undefined && measure !== undefined && measure < rule.min)
      errors.push(rule.message ?? name + " must be at least " + rule.min + unit);
    if (!empty && rule.max !== undefined && measure !== undefined && measure > rule.max)
      errors.push(rule.message ?? name + " must be at most " + rule.max + unit);
    if (!empty && rule.pattern && typeof value === "string") {
      const pattern = new RegExp(rule.pattern.source, rule.pattern.flags);
      if (!pattern.test(value)) errors.push(rule.message ?? name + " is invalid");
    }
    if (rule.validator) {
      try {
        const res = await rule.validator(value);
        if (typeof res === "string" && res) errors.push(res);
      } catch (err) {
        errors.push(rule.message ?? (err instanceof Error ? err.message : String(err)));
      }
    }
  }
  return errors;
}
export function createFormStore<T = Record<string, unknown>>(): FormInstance<T> {
  let values: Record<string, unknown> = {};
  let initialValues: Record<string, unknown> = {};
  const listDefaults = new Map<string, unknown[]>();
  const getResetBaseline = () => {
    let baseline = initialValues;
    for (const [name, value] of listDefaults) {
      if (getByPath(baseline, name) === undefined) baseline = setByPath(baseline, name, value);
    }
    return baseline;
  };
  let errors: Record<string, string[]> = {};
  let touched = false;
  let revision = 0;
  let resetEpoch = 0;
  let submitEpoch = 0;
  const clearErrors = (path: string) => {
    errors = Object.fromEntries(
      Object.entries(errors).filter(([key]) => !(key === path || key.startsWith(path + "."))),
    );
  };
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
      values = setByPath(values, name, value);
      touched = true;
      revision++;
      clearErrors(name);
      callbacks.onValuesChange?.({ [name]: value } as Partial<T>, { ...values } as Partial<T>);
      notify();
    },
    setFieldsValue: (next) => {
      touched = true;
      values = { ...values, ...(next as Record<string, unknown>) };
      revision++;
      Object.keys(next as Record<string, unknown>).forEach(clearErrors);
      callbacks.onValuesChange?.(next, { ...values } as Partial<T>);
      notify();
    },
    resetFields: (names) => {
      revision++;
      resetEpoch++;
      submitEpoch++;
      const baseline = getResetBaseline();
      if (names && names.length > 0) {
        names.forEach((n) => {
          values = setByPath(values, n, getByPath(baseline, n));
          clearErrors(n);
        });
      } else {
        values = { ...baseline };
        errors = {};
        touched = false;
      }
      notify();
    },
    validateFields: async (names) => {
      const capturedRevision = revision;
      const capturedReset = resetEpoch;
      const snapshot = values;
      const targetNames = names ?? Array.from(fieldRules.keys());
      const nextErrors: Record<string, string[]> = { ...errors };
      const errorFields: FormErrorField[] = [];

      for (const name of targetNames) {
        const rules = fieldRules.get(name);
        if (!rules || rules.length === 0) {
          delete nextErrors[name];
          continue;
        }
        const fieldErrs = await runRules(getByPath(snapshot, name), rules, name);
        if (fieldErrs.length > 0) {
          nextErrors[name] = fieldErrs;
          errorFields.push({ name, errors: fieldErrs });
        } else {
          delete nextErrors[name];
        }
      }

      if (capturedReset !== resetEpoch) return { ...values } as T;
      if (capturedRevision !== revision) return store.validateFields(names);
      errors = { ...errors };
      targetNames.forEach((name) => {
        if (nextErrors[name]) errors[name] = nextErrors[name];
        else delete errors[name];
      });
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
    getFieldError: (name) =>
      isSafePath(name) && Object.prototype.hasOwnProperty.call(errors, name) ? errors[name] : [],
    isFieldsTouched: () => touched,
    submit: () => {
      const request = ++submitEpoch;
      void store.validateFields().then(
        (vals) => {
          if (request === submitEpoch) callbacks.onFinish?.(vals);
        },
        (info: FormFinishFailedInfo<T>) => {
          if (request === submitEpoch) callbacks.onFinishFailed?.(info);
        },
      );
    },
    _subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    _registerField: (name, rules) => {
      if (!isSafePath(name)) throw new TypeError("Invalid field name");
      const registered = rules ?? [];
      fieldRules.set(name, registered);
      revision++;
      return () => {
        if (fieldRules.get(name) === registered) {
          fieldRules.delete(name);
          revision++;
        }
      };
    },
    _setInitialValues: (init) => {
      if (!init) return;
      initialValues = { ...(init as Record<string, unknown>) };
      if (!touched && Object.keys(values).length === 0) {
        values = { ...initialValues };
      }
    },
    _registerListDefault: (name, value) => {
      if (!isSafePath(name)) throw new TypeError("Invalid field name");
      listDefaults.set(name, value);
      if (getByPath(values, name) === undefined) {
        values = setByPath(values, name, value);
        revision++;
        notify();
      }
      return () => {
        if (listDefaults.get(name) === value) listDefaults.delete(name);
      };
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
  return useCallback(() => setTick((t) => t + 1), []);
}

export function useWatch<T = unknown>(
  name: string,
  form: FormInstance<Record<string, unknown>>,
): T | undefined {
  const getSnapshot = useCallback(() => form.getFieldValue(name) as T | undefined, [form, name]);
  return useSyncExternalStore(form._subscribe, getSnapshot, getSnapshot);
}
