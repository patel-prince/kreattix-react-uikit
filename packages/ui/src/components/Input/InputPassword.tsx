import clsx from "clsx";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useComponentProps } from "../ThemeProvider";
import { Input, type InputProps } from "./Input";
import styles from "./InputPassword.module.css";

export interface InputPasswordProps extends Omit<InputProps, "type"> {
  /** Controlled password visibility. Disabled fields are always masked. */
  visible?: boolean;
  /** Initial visibility when uncontrolled. Defaults to false. */
  defaultVisible?: boolean;
  /** Called when the user toggles visibility. */
  onVisibleChange?: (visible: boolean) => void;
  /** Detect Caps Lock while the field is focused. Defaults to true. */
  showCapsLockWarning?: boolean;
  /** Display a local, non-authoritative password-strength estimate. Defaults to false. */
  showStrength?: boolean;
}

type Strength = "Weak" | "Medium" | "Strong" | null;
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Conservative local estimate, not a password security or breach check. */
function estimateStrength(value: string): Strength {
  if (!value) return null;
  const chars = Array.from(value);
  const length = chars.length;
  const lower = value.toLowerCase();
  const unique = new Set(Array.from(lower)).size;
  if (
    length < 8 ||
    unique <= 2 ||
    /password|qwerty|letmein|welcome|admin|iloveyou|123456|abcdef/i.test(value) ||
    /^(.{1,4})\1{2,}$/u.test(value) ||
    /(.)\1{4,}/u.test(value)
  ) {
    return "Weak";
  }
  const classes = [
    /\p{Ll}/u.test(value),
    /\p{Lu}/u.test(value),
    /\p{N}/u.test(value),
    /[^\p{L}\p{N}\s]/u.test(value),
  ].filter(Boolean).length;
  // Letters in scripts without a case still constitute one character class.
  const diversity = classes || (/\p{L}/u.test(value) ? 1 : 0);
  if (
    (length >= 12 && diversity >= 3 && unique >= 8) ||
    (length >= 16 && diversity >= 2 && unique >= 10)
  ) {
    return "Strong";
  }
  if ((length >= 8 && diversity >= 2 && unique >= 5) || (length >= 12 && unique >= 8)) {
    return "Medium";
  }
  return "Weak";
}

function StrengthIndicator({ strength, id }: { strength: Strength; id: string }) {
  const level = strength === "Strong" ? 3 : strength === "Medium" ? 2 : strength === "Weak" ? 1 : 0;
  return (
    <div className={styles.strength} data-strength={strength?.toLowerCase() ?? "none"}>
      <div className={styles.strengthBars} aria-hidden="true">
        {[1, 2, 3].map((segment) => (
          <span
            key={segment}
            className={clsx(styles.strengthBar, segment <= level && styles.activeBar)}
          />
        ))}
      </div>
      <span id={id} role="status" aria-atomic="true">
        Password strength: {strength ?? "Not rated"}
      </span>
    </div>
  );
}

function CapsLockIndicator({ active, id }: { active: boolean; id: string }) {
  return (
    <span className={clsx(styles.capsLock, active && styles.capsLockActive)}>
      {active ? (
        <svg
          data-kx-password-caps-icon=""
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 3Q12.8 3 13.4 4.2L20.1 17.8Q21 19 19.6 19H4.4Q3 19 3.9 17.8L10.6 4.2Q11.2 3 12 3Z" />
          <path d="M12 8.25V12" />
          <circle cx="12" cy="15.75" r="1" fill="currentColor" stroke="none" />
        </svg>
      ) : null}
      <span
        id={id}
        data-kx-password-caps-bubble={active ? "" : undefined}
        role={active ? "status" : undefined}
        aria-live="polite"
        aria-atomic="true"
        className={clsx(styles.warningBubble, active && styles.warningBubbleOpen)}
      >
        {active ? "Caps Lock is on" : null}
      </span>
    </span>
  );
}
function VisibilityIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {visible ? (
        <path d="M11 5.5Q17.5 5.2 21 12Q20.1 13.2 19.1 14M13 18.5Q6.5 18.8 3 12Q3.9 10.8 4.9 10M4 4L20 20" />
      ) : (
        <>
          <path d="M3 12Q6.75 5.5 12 5.5Q17.25 5.5 21 12Q17.25 18.5 12 18.5Q6.75 18.5 3 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

/** A native password field with a keyboard-accessible visibility control. */
export function InputPassword(rawProps: InputPasswordProps) {
  const {
    id,
    endIcon,
    disabled,
    readOnly,
    fullWidth,
    dir,
    value,
    defaultValue,
    ref,
    visible: controlledVisible,
    defaultVisible = false,
    onVisibleChange,
    showCapsLockWarning = true,
    showStrength = false,
    onFocus,
    onBlur,
    onKeyDown,
    onKeyUp,
    onChange,
    onCompositionStart,
    onCompositionEnd,
    "aria-describedby": describedBy,
    ...props
  } = useComponentProps("Input", rawProps, {});
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const warningId = generatedId + "-caps-lock";
  const strengthId = generatedId + "-strength";
  const [uncontrolledVisible, setUncontrolledVisible] = useState(defaultVisible);
  const canToggle = !disabled;
  const isVisible = canToggle && (controlledVisible ?? uncontrolledVisible);
  useEffect(() => {
    if (disabled) setUncontrolledVisible(false);
  }, [disabled]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRefs = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") {
        const cleanup = ref(node);
        if (typeof cleanup === "function") {
          return () => {
            inputRef.current = null;
            cleanup();
          };
        }
      } else if (ref) ref.current = node;
    },
    [ref],
  );

  const focused = useRef(false);
  const [capsLock, setCapsLock] = useState(false);
  useEffect(() => {
    if (disabled || !showCapsLockWarning) {
      setCapsLock(false);
      if (disabled) focused.current = false;
    }
  }, [disabled, showCapsLockWarning]);
  const warn = showCapsLockWarning && !disabled && capsLock;
  const updateCapsLock: InputProps["onKeyDown"] = (event) => {
    if (showCapsLockWarning && !disabled && focused.current) {
      const native = event.nativeEvent;
      setCapsLock(
        typeof native.getModifierState === "function" && native.getModifierState("CapsLock"),
      );
    }
  };

  const isControlledValue = value !== undefined;
  const composing = useRef(false);
  const [strength, setStrength] = useState<Strength>(() =>
    showStrength ? estimateStrength(String(value ?? defaultValue ?? "")) : null,
  );
  const controlledStrength =
    showStrength && isControlledValue ? estimateStrength(String(value)) : null;
  const displayedStrength = isControlledValue ? controlledStrength : strength;

  const updateStrength = useCallback(() => {
    if (showStrength && !isControlledValue && !composing.current) {
      setStrength(estimateStrength(inputRef.current?.value ?? ""));
    }
  }, [showStrength, isControlledValue]);

  useIsomorphicLayoutEffect(() => {
    if (showStrength) updateStrength();
    else setStrength(null);
  }, [showStrength, defaultValue, isControlledValue, updateStrength]);

  useEffect(() => {
    const input = inputRef.current;
    if (!input || !showStrength || isControlledValue) return;
    const onReset = (event: Event) => {
      if (event.target !== input.form) return;
      queueMicrotask(() => {
        if (inputRef.current === input) {
          composing.current = false;
          updateStrength();
        }
      });
    };
    input.ownerDocument.addEventListener("reset", onReset);
    return () => input.ownerDocument.removeEventListener("reset", onReset);
  }, [showStrength, isControlledValue, updateStrength]);

  const toggle = (
    <button
      type="button"
      className={styles.toggle}
      aria-controls={inputId}
      aria-label={isVisible ? "Hide password" : "Show password"}
      disabled={!canToggle}
      onMouseDown={(event) => {
        // Mouse activation must not interrupt typing; keyboard users retain button focus.
        if (event.currentTarget.ownerDocument.activeElement?.id === inputId) event.preventDefault();
      }}
      onClick={() => {
        if (!canToggle) return;
        const next = !isVisible;
        if (controlledVisible === undefined) setUncontrolledVisible(next);
        onVisibleChange?.(next);
      }}
    >
      <VisibilityIcon visible={isVisible} />
    </button>
  );
  const descriptions = [
    describedBy,
    warn ? warningId : undefined,
    showStrength ? strengthId : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={clsx(
        styles.field,
        showStrength && styles.withFeedback,
        fullWidth && styles.fullWidth,
      )}
      dir={dir}
    >
      <Input
        {...props}
        id={inputId}
        type={isVisible ? "text" : "password"}
        disabled={disabled}
        readOnly={readOnly}
        fullWidth={fullWidth}
        dir={dir}
        value={value}
        defaultValue={defaultValue}
        ref={setRefs}
        aria-describedby={descriptions || undefined}
        onFocus={(event) => {
          focused.current = true;
          onFocus?.(event);
        }}
        onBlur={(event) => {
          focused.current = false;
          setCapsLock(false);
          composing.current = false;
          updateStrength();
          onBlur?.(event);
        }}
        onKeyDown={(event) => {
          updateCapsLock?.(event);
          onKeyDown?.(event);
        }}
        onKeyUp={(event) => {
          updateCapsLock?.(event);
          onKeyUp?.(event);
        }}
        onChange={(event) => {
          updateStrength();
          onChange?.(event);
        }}
        onCompositionStart={(event) => {
          composing.current = true;
          onCompositionStart?.(event);
        }}
        onCompositionEnd={(event) => {
          composing.current = false;
          updateStrength();
          onCompositionEnd?.(event);
        }}
        endIcon={
          <span className={styles.actions}>
            {endIcon}
            {showCapsLockWarning ? <CapsLockIndicator active={warn} id={warningId} /> : null}
            {toggle}
          </span>
        }
      />
      {showStrength ? <StrengthIndicator id={strengthId} strength={displayedStrength} /> : null}
    </div>
  );
}
