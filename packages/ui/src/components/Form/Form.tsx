import clsx from "clsx";
import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import { Label } from "../Label";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Form.module.css";
import {
  useForceUpdate,
  useForm,
  useWatch,
  type FormFinishFailedInfo,
  type FormInstance,
  type FormRule,
} from "./useForm";

export type FormLayout = "vertical" | "horizontal" | "inline";
export type FormSize = "sm" | "md" | "lg";

export interface FormOwnProps<T = Record<string, unknown>> {
  form?: FormInstance<T>;
  initialValues?: Partial<T>;
  layout?: FormLayout;
  size?: FormSize;
  disabled?: boolean;
  onFinish?: (values: T) => void;
  onFinishFailed?: (errorInfo: FormFinishFailedInfo<T>) => void;
  onValuesChange?: (changedValues: Partial<T>, allValues: Partial<T>) => void;
}

export type FormProps<T = Record<string, unknown>> = FormOwnProps<T> &
  Omit<ComponentProps<"form">, keyof FormOwnProps<T>>;

interface FormContextValue {
  form: FormInstance<Record<string, unknown>>;
  size: FormSize;
  disabled: boolean;
}

const FormContext = createContext<FormContextValue | null>(null);

function FormRoot<T = Record<string, unknown>>(rawProps: FormProps<T>) {
  const {
    form: externalForm,
    initialValues,
    layout,
    size,
    disabled,
    onFinish,
    onFinishFailed,
    onValuesChange,
    children,
    className,
    onSubmit,
    ...props
  } = useComponentProps("Form", rawProps as FormProps<Record<string, unknown>>, {
    layout: "vertical",
    size: "md",
    disabled: false,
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
    () => ({ form, size: size ?? "md", disabled: disabled ?? false }),
    [form, size, disabled],
  );

  return (
    <FormContext.Provider value={ctxValue}>
      <form
        className={classes}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(e);
          form.submit();
        }}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

export interface FormItemProps {
  name?: string;
  label?: ReactNode;
  required?: boolean;
  help?: ReactNode;
  extra?: ReactNode;
  rules?: FormRule[];
  valuePropName?: string;
  className?: string;
  children?: ReactNode;
}

function FormItem({
  name,
  label,
  required,
  help,
  extra,
  rules,
  valuePropName = "value",
  className,
  children,
}: FormItemProps) {
  const ctx = useContext(FormContext);
  const forceUpdate = useForceUpdate();

  useEffect(() => {
    if (!ctx || !name) return;
    const unsub = ctx.form._subscribe(forceUpdate);
    const unreg = ctx.form._registerField(name, rules);
    return () => {
      unsub();
      unreg();
    };
  }, [ctx, name, rules]);

  const errors = ctx && name ? ctx.form.getFieldError(name) : [];
  const hasError = errors.length > 0;
  const isRequired = required ?? Boolean(rules?.some((r) => r.required));

  let control = children;
  if (ctx && name && isValidElement(children)) {
    const child = children as ReactElement<Record<string, unknown>>;
    const fieldValue = ctx.form.getFieldValue(name);
    const injected: Record<string, unknown> = {
      [valuePropName]: valuePropName === "checked" ? Boolean(fieldValue) : (fieldValue ?? ""),
      disabled: child.props.disabled ?? ctx.disabled,
      size: child.props.size ?? ctx.size,
      error: child.props.error ?? hasError,
    };
    if (
      valuePropName !== "checked" &&
      !("onCheckedChange" in child.props) &&
      !("onValueChange" in child.props) &&
      !(typeof child.type === "function" && child.type.name === "Select") &&
      ("onChange" in child.props ||
        typeof child.type !== "string" ||
        (typeof child.type === "string" &&
          (child.type === "input" || child.type === "textarea" || child.type === "select")))
    ) {
      injected.onChange = (e: unknown) => {
        const nextVal =
          e && typeof e === "object" && "target" in e
            ? (e as { target: { value?: unknown; checked?: boolean } }).target[
                valuePropName === "checked" ? "checked" : "value"
              ]
            : e;
        ctx.form.setFieldValue(name, nextVal);
        if (typeof child.props.onChange === "function") {
          (child.props.onChange as (ev: unknown) => void)(e);
        }
      };
    }
    if (valuePropName === "checked") {
      injected.onCheckedChange = (val: boolean) => {
        ctx.form.setFieldValue(name, val);
        if (typeof child.props.onCheckedChange === "function") {
          (child.props.onCheckedChange as (v: boolean) => void)(val);
        }
      };
    }
    if (
      valuePropName !== "checked" &&
      ("onValueChange" in child.props ||
        (typeof child.type === "function" && child.type.name === "Select"))
    ) {
      injected.onValueChange = (val: string) => {
        ctx.form.setFieldValue(name, val);
        if (typeof child.props.onValueChange === "function") {
          (child.props.onValueChange as (v: string) => void)(val);
        }
      };
    }
    control = cloneElement(child, injected);
  }

  return (
    <div className={clsx(styles.item, className)}>
      {label ? (
        <Label size={ctx?.size} required={isRequired} disabled={ctx?.disabled}>
          {label}
        </Label>
      ) : null}
      <div className={styles.itemControl}>
        {control}
        {hasError ? <div className={styles.errorText}>{errors[0]}</div> : null}
        {!hasError && help ? <div className={styles.help}>{help}</div> : null}
        {extra ? <div className={styles.extra}>{extra}</div> : null}
      </div>
    </div>
  );
}

export interface FormListFieldData {
  key: number;
  name: string;
}

export interface FormListOperation {
  add: (defaultValue?: unknown, insertIndex?: number) => void;
  remove: (index: number) => void;
  move: (from: number, to: number) => void;
}

export interface FormListProps {
  name: string;
  initialValue?: unknown[];
  children: (fields: FormListFieldData[], operation: FormListOperation) => ReactNode;
}

function FormList({ name, initialValue, children }: FormListProps) {
  const ctx = useContext(FormContext);
  const forceUpdate = useForceUpdate();
  const keyCounter = useRef(0);
  const keysRef = useRef<number[]>([]);

  useEffect(() => {
    if (!ctx) return;
    if (initialValue && ctx.form.getFieldValue(name) === undefined) {
      ctx.form.setFieldValue(name, initialValue);
    }
    return ctx.form._subscribe(forceUpdate);
  }, [ctx, name]);

  const rawList = ctx ? ctx.form.getFieldValue(name) : initialValue;
  const list = Array.isArray(rawList) ? rawList : [];

  while (keysRef.current.length < list.length) {
    keysRef.current.push(keyCounter.current++);
  }
  if (keysRef.current.length > list.length) {
    keysRef.current = keysRef.current.slice(0, list.length);
  }

  const fields: FormListFieldData[] = list.map((_, index) => ({
    key: keysRef.current[index],
    name: `${name}.${index}`,
  }));

  const operation: FormListOperation = {
    add: (defaultValue = "", insertIndex) => {
      if (!ctx) return;
      const next = [...list];
      const idx = insertIndex ?? next.length;
      next.splice(idx, 0, defaultValue);
      keysRef.current.splice(idx, 0, keyCounter.current++);
      ctx.form.setFieldValue(name, next);
    },
    remove: (index) => {
      if (!ctx) return;
      const next = list.filter((_, i) => i !== index);
      keysRef.current = keysRef.current.filter((_, i) => i !== index);
      ctx.form.setFieldValue(name, next);
    },
    move: (from, to) => {
      if (!ctx || from === to) return;
      const next = [...list];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      const nextKeys = [...keysRef.current];
      const [k] = nextKeys.splice(from, 1);
      nextKeys.splice(to, 0, k);
      keysRef.current = nextKeys;
      ctx.form.setFieldValue(name, next);
    },
  };

  return <>{children(fields, operation)}</>;
}

export const Form = Object.assign(FormRoot, {
  Item: FormItem,
  List: FormList,
  useForm,
  useWatch,
}) as (<T = Record<string, unknown>>(props: FormProps<T>) => React.ReactElement | null) & {
  Item: typeof FormItem;
  List: typeof FormList;
  useForm: typeof useForm;
  useWatch: typeof useWatch;
};
