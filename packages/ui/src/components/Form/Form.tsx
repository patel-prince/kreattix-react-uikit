import clsx from "clsx";
import { useContext, useEffect, useMemo, useRef, type ComponentProps, type ReactNode } from "react";
import { Field, type FieldProps } from "../Field";
import {
  FormContext,
  type FormLayout,
  type FormSize,
  type FormValidationMode,
} from "./formContext";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Form.module.css";
import {
  useForceUpdate,
  useForm,
  useWatch,
  type FormFinishFailedInfo,
  type FormInstance,
} from "./useForm";

export type { FormLayout, FormSize, FormValidationMode } from "./formContext";

export interface FormOwnProps<T = Record<string, unknown>> {
  form?: FormInstance<T>;
  initialValues?: Partial<T>;
  layout?: FormLayout;
  size?: FormSize;
  disabled?: boolean;
  validationMode?: FormValidationMode;
  onFinish?: (values: T) => void;
  onFinishFailed?: (errorInfo: FormFinishFailedInfo<T>) => void;
  onValuesChange?: (changedValues: Partial<T>, allValues: Partial<T>) => void;
}

export type FormProps<T = Record<string, unknown>> = FormOwnProps<T> &
  Omit<ComponentProps<"form">, keyof FormOwnProps<T>>;

function FormRoot<T = Record<string, unknown>>(rawProps: FormProps<T>) {
  const {
    form: externalForm,
    initialValues,
    layout,
    size,
    disabled,
    validationMode,
    onFinish,
    onFinishFailed,
    onValuesChange,
    children,
    className,
    onSubmit,
    onReset,
    noValidate,
    ...props
  } = useComponentProps("Form", rawProps as FormProps<Record<string, unknown>>, {
    layout: "vertical",
    size: "md",
    disabled: false,
    validationMode: "onSubmit",
  });

  const [form] = useForm(externalForm as FormInstance<Record<string, unknown>> | undefined);
  const initializedRef = useRef(false);
  if (!initializedRef.current) {
    initializedRef.current = true;
    form._setInitialValues(initialValues as Record<string, unknown> | undefined);
  }
  useEffect(() => {
    form._setInitialValues(initialValues as Record<string, unknown> | undefined);
  }, [form, initialValues]);

  useEffect(() => {
    form._setCallbacks({
      onFinish: onFinish as ((values: Record<string, unknown>) => void) | undefined,
      onFinishFailed: onFinishFailed as
        | ((info: FormFinishFailedInfo<Record<string, unknown>>) => void)
        | undefined,
      onValuesChange: onValuesChange as
        | ((changed: Record<string, unknown>, all: Record<string, unknown>) => void)
        | undefined,
    });
  }, [form, onFinish, onFinishFailed, onValuesChange]);

  const classes = clsx(styles.form, layout && styles[`layout-${layout}`], className);
  const ctxValue = useMemo(
    () => ({
      form,
      size: size ?? "md",
      disabled: disabled ?? false,
      validationMode: validationMode ?? "onSubmit",
    }),
    [form, size, disabled, validationMode],
  );

  return (
    <FormContext.Provider value={ctxValue}>
      <form
        className={classes}
        noValidate={noValidate ?? true}
        onReset={(e) => {
          onReset?.(e);
          if (!e.defaultPrevented) form.resetFields();
        }}
        onSubmit={(e) => {
          onSubmit?.(e);
          if (e.defaultPrevented) return;
          e.preventDefault();
          if (!disabled) form.submit();
        }}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

export type FormItemProps = FieldProps;

export interface FormListFieldData {
  key: number;
  name: string;
}

export interface FormListOperation {
  add: (defaultValue?: unknown, insertIndex?: number) => void;
  remove: (index: number) => void;
  move: (from: number, to: number) => void;
  canAdd: boolean;
  canRemove: boolean;
  errors: readonly string[];
}

export interface FormListProps {
  name: string;
  initialValue?: unknown[];
  /** Minimum row count. Does not fabricate initial values. */
  minItems?: number;
  /** Maximum row count. Defaults to unlimited. */
  maxItems?: number;
  children: (fields: FormListFieldData[], operation: FormListOperation) => ReactNode;
}

function normalizeCount(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : fallback;
}
function FormList({ name, initialValue, minItems, maxItems, children }: FormListProps) {
  const ctx = useContext(FormContext);
  const form = ctx?.form;
  const forceUpdate = useForceUpdate();
  const keyCounter = useRef(0);
  const keysRef = useRef<number[]>([]);
  const minimum = normalizeCount(minItems, 0);
  const maximum = Math.max(minimum, normalizeCount(maxItems, Infinity));

  useEffect(() => {
    if (!form) return;
    const unsubscribe = form._subscribe(forceUpdate);
    const unregisterDefault = initialValue
      ? form._registerListDefault(name, initialValue)
      : undefined;
    return () => {
      unsubscribe();
      unregisterDefault?.();
    };
  }, [form, name, initialValue, forceUpdate]);
  useEffect(() => {
    if (!form || (minimum === 0 && maximum === Infinity)) return;
    return form._registerField(name, [
      {
        validator: (value) => {
          const count = Array.isArray(value) ? value.length : 0;
          if (count < minimum)
            return "Add at least " + minimum + (minimum === 1 ? " item." : " items.");
          if (count > maximum)
            return "Use no more than " + maximum + (maximum === 1 ? " item." : " items.");
        },
      },
    ]);
  }, [form, name, minimum, maximum]);
  function readList() {
    const value = form ? form.getFieldValue(name) : initialValue;
    return Array.isArray(value) ? value : [];
  }
  function syncKeys(length: number) {
    while (keysRef.current.length < length) keysRef.current.push(keyCounter.current++);
    if (keysRef.current.length > length) keysRef.current = keysRef.current.slice(0, length);
  }
  const list = readList();
  syncKeys(list.length);
  const fields = list.map((_, index) => ({
    key: keysRef.current[index],
    name: name + "." + index,
  }));
  const operation: FormListOperation = {
    canAdd: Boolean(form && !ctx?.disabled && list.length < maximum),
    canRemove: Boolean(form && !ctx?.disabled && list.length > minimum),
    errors: form?.getFieldError(name) ?? [],
    add: (defaultValue = "", insertIndex) => {
      const current = readList();
      if (!form || ctx?.disabled || current.length >= maximum) return;
      syncKeys(current.length);
      const next = [...current];
      const idx = Math.max(0, Math.min(next.length, Math.trunc(insertIndex ?? next.length)));
      if (!Number.isFinite(idx)) return;
      next.splice(idx, 0, defaultValue);
      keysRef.current.splice(idx, 0, keyCounter.current++);
      form.setFieldValue(name, next);
    },
    remove: (index) => {
      const current = readList();
      if (
        !form ||
        ctx?.disabled ||
        current.length <= minimum ||
        !Number.isInteger(index) ||
        index < 0 ||
        index >= current.length
      )
        return;
      syncKeys(current.length);
      keysRef.current = keysRef.current.filter((_, i) => i !== index);
      form.setFieldValue(
        name,
        current.filter((_, i) => i !== index),
      );
    },
    move: (from, to) => {
      const current = readList();
      if (
        !form ||
        ctx?.disabled ||
        from === to ||
        !Number.isInteger(from) ||
        !Number.isInteger(to) ||
        from < 0 ||
        to < 0 ||
        from >= current.length ||
        to >= current.length
      )
        return;
      syncKeys(current.length);
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      const [key] = keysRef.current.splice(from, 1);
      keysRef.current.splice(to, 0, key);
      form.setFieldValue(name, next);
    },
  };
  return <>{children(fields, operation)}</>;
}
export const Form = Object.assign(FormRoot, {
  Item: Field,
  Field,
  List: FormList,
  useForm,
  useWatch,
}) as (<T = Record<string, unknown>>(props: FormProps<T>) => React.ReactElement | null) & {
  Item: typeof Field;
  Field: typeof Field;
  List: typeof FormList;
  useForm: typeof useForm;
  useWatch: typeof useWatch;
};
