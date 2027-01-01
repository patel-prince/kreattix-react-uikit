import { Field as BaseField } from "@base-ui/react/field";
import clsx from "clsx";
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import { Checkbox } from "../Checkbox";
import { Input } from "../Input";
import { Label } from "../Label";
import { Select } from "../Select";
import { Switch } from "../Switch";
import { Textarea } from "../Textarea";
import { Tooltip, type TooltipProps } from "../Tooltip";
import { FormContext, type FormSize, type FormValidationMode } from "../Form/formContext";
import { useForceUpdate, type FormRule } from "../Form/useForm";
import styles from "../Form/Form.module.css";

export type FieldTooltipIconPosition = "before" | "after" | "end";
export interface FieldTooltipOptions extends Omit<
  TooltipProps,
  "children" | "open" | "defaultOpen" | "onOpenChange"
> {
  iconPosition?: FieldTooltipIconPosition;
}
export interface FieldProps extends Omit<ComponentProps<"div">, "children"> {
  name?: string;
  label?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  size?: FormSize;
  description?: ReactNode;
  /** Legacy helper; hidden by validation errors. */
  help?: ReactNode;
  extra?: ReactNode;
  rules?: FormRule[];
  errors?: string | readonly string[];
  invalid?: boolean;
  renderError?: (errors: readonly string[]) => ReactNode;
  labelTooltip?: ReactNode | FieldTooltipOptions;
  valuePropName?: string;
  trigger?: "onChange" | "onValueChange" | "onCheckedChange";
  validationMode?: FormValidationMode;
  /** Explicit compound mode for nested custom layouts. */
  composed?: boolean;
  children?: ReactNode;
}
interface FieldContextValue {
  inputId: string;
  labelId: string;
  descriptionId: string;
  errorId: string;
  label?: ReactNode;
  description?: ReactNode;
  labelTooltip?: FieldProps["labelTooltip"];
  required: boolean;
  disabled: boolean;
  size?: FormSize;
  errors: readonly string[];
  renderError?: FieldProps["renderError"];
  renderControl: (children: ReactNode) => ReactNode;
}
const FieldContext = createContext<FieldContextValue | null>(null);
const EMPTY_ERRORS: readonly string[] = [];
function useFieldContext() {
  const context = useContext(FieldContext);
  if (!context) throw new Error("Field parts must be rendered within a Field.");
  return context;
}
function joinIds(...ids: unknown[]) {
  return (
    [
      ...new Set(
        ids.flatMap((id) => (typeof id === "string" ? id.split(/\s+/).filter(Boolean) : [])),
      ),
    ].join(" ") || undefined
  );
}
function isOptions(value: FieldProps["labelTooltip"]): value is FieldTooltipOptions {
  return value != null && typeof value === "object" && !isValidElement(value) && "content" in value;
}
function LabelInfo({
  tooltip,
  label,
}: {
  tooltip: NonNullable<FieldProps["labelTooltip"]>;
  label: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const {
    iconPosition: _position,
    content,
    ...options
  } = isOptions(tooltip) ? tooltip : { content: tooltip };
  return (
    <Tooltip {...options} content={content} open={open} onOpenChange={setOpen}>
      <button
        type="button"
        className={styles.labelInfo}
        aria-label={typeof label === "string" ? label + " information" : "Field information"}
        onClick={(event) => {
          event.currentTarget.focus();
          setOpen(true);
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 11v5M12 8h.01"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </Tooltip>
  );
}
function FieldLabel({
  children,
  className,
  ...props
}: Omit<ComponentProps<typeof Label>, "id" | "htmlFor">) {
  const field = useFieldContext();
  const label = children ?? field.label;
  const tooltip = field.labelTooltip;
  const position = isOptions(tooltip) ? (tooltip.iconPosition ?? "after") : "after";
  if (label == null || label === false || label === "") return null;
  return (
    <div className={clsx(styles.labelRow, position === "end" && styles.labelRowEnd)}>
      {tooltip != null && tooltip !== false && position === "before" && (
        <LabelInfo tooltip={tooltip} label={label} />
      )}
      <Label
        {...props}
        id={field.labelId}
        htmlFor={field.inputId}
        size={props.size ?? field.size}
        required={field.required}
        disabled={field.disabled}
        className={className}
      >
        {label}
      </Label>
      {tooltip != null && tooltip !== false && position !== "before" && (
        <LabelInfo tooltip={tooltip} label={label} />
      )}
    </div>
  );
}
function FieldDescription({ children, className, ...props }: Omit<ComponentProps<"div">, "id">) {
  const field = useFieldContext();
  const content = children ?? field.description;
  if (content == null || content === false || content === "") return null;
  return (
    <div {...props} id={field.descriptionId} className={clsx(styles.help, className)}>
      {content}
    </div>
  );
}
function FieldError({ className, ...props }: Omit<ComponentProps<"div">, "id" | "children">) {
  const field = useFieldContext();
  if (!field.errors.length) return null;
  return (
    <div
      {...props}
      id={field.errorId}
      role={props.role ?? "alert"}
      className={clsx(styles.errorText, className)}
    >
      {field.renderError
        ? field.renderError(field.errors)
        : field.errors.map((error, i) => <div key={i}>{error}</div>)}
    </div>
  );
}
function FieldControl({ children }: { children: ReactNode }) {
  return <>{useFieldContext().renderControl(children)}</>;
}
function FieldGroupItem(props: ComponentProps<typeof BaseField.Item>) {
  return <BaseField.Item {...props} />;
}
function hasPart(children: ReactNode, part: unknown): boolean {
  return Children.toArray(children).some(
    (child) =>
      isValidElement(child) &&
      (child.type === part || hasPart((child.props as { children?: ReactNode }).children, part)),
  );
}
function findControl(children: ReactNode): ReactElement<Record<string, unknown>> | undefined {
  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue;
    if (child.type === FieldControl) {
      const controls = Children.toArray((child.props as { children?: ReactNode }).children).filter(
        isValidElement,
      );
      if (controls.length === 1) return controls[0] as ReactElement<Record<string, unknown>>;
    }
    const nested = findControl((child.props as { children?: ReactNode }).children);
    if (nested) return nested;
  }
  return undefined;
}
function FieldRoot({
  name,
  label,
  required,
  disabled,
  size,
  description,
  help,
  extra,
  rules,
  errors: externalErrors,
  invalid,
  renderError,
  labelTooltip,
  valuePropName,
  trigger,
  validationMode,
  composed,
  children,
  className,
  onBlurCapture,
  ...props
}: FieldProps) {
  const formContext = useContext(FormContext);
  const form = formContext?.form;
  const forceUpdate = useForceUpdate();
  const uid = useId();
  const direct = Children.toArray(children).filter(isValidElement);
  const detectedCompound = [
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldControl,
    FieldGroupItem,
  ].some((part) => hasPart(children, part));
  const explicit = composed ?? detectedCompound;
  const directControl = explicit
    ? findControl(children)
    : direct.length === 1
      ? (direct[0] as ReactElement<Record<string, unknown>>)
      : undefined;
  const inputId =
    (typeof directControl?.props.id === "string" ? directControl.props.id : undefined) ??
    "kx-field-" + uid;
  const labelId = inputId + "-label";
  const descriptionId = inputId + "-description";
  const errorId = inputId + "-error";
  const helpId = inputId + "-help";
  const extraId = inputId + "-extra";
  const fieldSize = size ?? formContext?.size;
  const fieldDisabled = disabled ?? formContext?.disabled ?? false;
  const fieldRequired =
    required ?? Boolean(rules?.some((rule) => rule.required) || directControl?.props.required);
  const fieldMode = validationMode ?? formContext?.validationMode ?? "onSubmit";
  const ruleLabel = typeof label === "string" ? label : (name?.split(".").pop() ?? "Field");
  const effectiveRules = useMemo(() => {
    const result = [...(rules ?? [])];
    if (fieldRequired && !result.some((rule) => rule.required))
      result.unshift({ required: true, message: ruleLabel + " is required" });
    const inputType = directControl?.props.type;
    if (inputType === "email" || inputType === "url") {
      if (!result.some((rule) => rule.type === inputType))
        result.push({ type: inputType, message: ruleLabel + " is not a valid " + inputType });
    }
    return result;
  }, [rules, fieldRequired, ruleLabel, directControl?.props.type]);
  useEffect(() => {
    if (!form || !name) return;
    let value = form.getFieldValue(name);
    let messages = form.getFieldError(name);
    const unsubscribe = form._subscribe(() => {
      const nextValue = form.getFieldValue(name);
      const nextMessages = form.getFieldError(name);
      if (
        !Object.is(value, nextValue) ||
        messages.length !== nextMessages.length ||
        messages.some((message, i) => message !== nextMessages[i])
      ) {
        value = nextValue;
        messages = nextMessages;
        forceUpdate();
      }
    });
    const unregister = form._registerField(name, fieldDisabled ? [] : effectiveRules);
    return () => {
      unsubscribe();
      unregister();
    };
  }, [form, name, effectiveRules, fieldDisabled, forceUpdate]);

  const errors =
    typeof externalErrors === "string"
      ? externalErrors
        ? [externalErrors]
        : EMPTY_ERRORS
      : (externalErrors ?? (name && form ? form.getFieldError(name) : EMPTY_ERRORS));
  const hasError = errors.length > 0;
  const fieldInvalid = invalid ?? hasError;
  const hasLabel = explicit ? hasPart(children, FieldLabel) : label != null && label !== "";
  const hasDescription = explicit
    ? hasPart(children, FieldDescription)
    : description != null && description !== "";
  const errorShown = hasError && (!explicit || hasPart(children, FieldError));
  const validate = () => {
    if (form && name && !fieldDisabled) void form.validateFields([name]).catch(() => {});
  };
  function renderControl(content: ReactNode): ReactNode {
    if (!isValidElement(content)) return content;
    const child = content as ReactElement<Record<string, unknown>>;
    const childProps = child.props;
    const native = typeof child.type === "string";
    const known = [
      Input,
      Input.Password,
      Input.Number,
      Input.OTP,
      Checkbox,
      Switch,
      Select,
      Textarea,
    ].some((type) => child.type === type);
    const checkbox =
      child.type === Checkbox ||
      child.type === Switch ||
      (child.type === "input" && childProps.type === "checkbox");
    const select = child.type === Select;
    const binding = valuePropName ?? (checkbox ? "checked" : "value");
    const event =
      trigger ??
      (binding === "checked" && !native
        ? "onCheckedChange"
        : select || "onValueChange" in childProps
          ? "onValueChange"
          : "onChange");
    const inherited: Record<string, unknown> = {
      id: inputId,
      name: childProps.name ?? name,
      disabled: childProps.disabled ?? fieldDisabled,
      required: childProps.required ?? fieldRequired,
      "aria-invalid": childProps["aria-invalid"] ?? (fieldInvalid || undefined),
      "aria-labelledby":
        childProps["aria-labelledby"] ??
        (childProps["aria-label"] ? undefined : hasLabel ? labelId : undefined),
      "aria-describedby": joinIds(
        childProps["aria-describedby"],
        hasDescription && descriptionId,
        errorShown && errorId,
        !explicit && !hasError && help != null && helpId,
        !explicit && extra != null && extraId,
      ),
    };
    // Only controls with an intrinsic fullWidth API opt into Field's default.
    const widthControl = [Input, Input.Password, Input.Number, Select, Textarea].some(
      (type) => child.type === type,
    );
    if (widthControl) inherited.fullWidth = childProps.fullWidth ?? true;
    if (known) {
      if (fieldSize !== undefined) inherited.size = childProps.size ?? fieldSize;
      inherited.error = childProps.error ?? fieldInvalid;
    }
    if (form && name) {
      const current = form.getFieldValue(name);
      inherited[binding] =
        binding === "checked"
          ? Boolean(current)
          : select && childProps.multiple
            ? (current ?? [])
            : child.type === Input.Number || select
              ? (current ?? null)
              : (current ?? "");
      inherited[event] = (...args: unknown[]) => {
        const first = args[0];
        const next =
          first && typeof first === "object" && "target" in first
            ? (first as { target: Record<string, unknown> }).target[
                binding === "checked" ? "checked" : "value"
              ]
            : first;
        if (!fieldDisabled) {
          form.setFieldValue(name, next);
          if (fieldMode === "onChange") validate();
        }
        if (typeof childProps[event] === "function")
          (childProps[event] as (...events: unknown[]) => void)(...args);
      };
    }
    return cloneElement(child, inherited);
  }
  const context: FieldContextValue = {
    inputId,
    labelId,
    descriptionId,
    errorId,
    label,
    description,
    labelTooltip,
    required: fieldRequired,
    disabled: fieldDisabled,
    size: fieldSize,
    errors,
    renderError,
    renderControl,
  };
  return (
    <FieldContext.Provider value={context}>
      <BaseField.Root
        {...props}
        name={name}
        disabled={fieldDisabled}
        invalid={fieldInvalid}
        className={clsx(styles.item, className)}
        onBlurCapture={(event) => {
          onBlurCapture?.(event);
          if (fieldMode === "onBlur" && !event.currentTarget.contains(event.relatedTarget))
            validate();
        }}
      >
        {explicit ? (
          children
        ) : (
          <>
            <FieldLabel />
            <div className={styles.itemControl}>
              <FieldControl>{children}</FieldControl>
              <FieldDescription />
              <FieldError />
              {!hasError && help != null && (
                <div id={helpId} className={styles.help}>
                  {help}
                </div>
              )}
              {extra != null && (
                <div id={extraId} className={styles.extra}>
                  {extra}
                </div>
              )}
            </div>
          </>
        )}
      </BaseField.Root>
    </FieldContext.Provider>
  );
}
export interface FieldActionsProps extends ComponentProps<"div"> {
  /** Reserve a standard label row to align actions with adjacent vertically labelled controls. */
  reserveLabelSpace?: boolean;
}
function FieldActions({ reserveLabelSpace = true, className, ...props }: FieldActionsProps) {
  return (
    <div
      {...props}
      className={clsx(
        styles.fieldActions,
        reserveLabelSpace && styles.fieldActionsReserve,
        className,
      )}
    />
  );
}
export const Field = Object.assign(FieldRoot, {
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: FieldGroupItem,
  Actions: FieldActions,
});
