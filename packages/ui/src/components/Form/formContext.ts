import { createContext } from "react";
import type { FormInstance } from "./useForm";
export type FormLayout = "vertical" | "horizontal" | "inline";
export type FormSize = "sm" | "md" | "lg";
export type FormValidationMode = "onSubmit" | "onBlur" | "onChange";
export interface FormContextValue {
  form: FormInstance<Record<string, unknown>>;
  size: FormSize;
  disabled: boolean;
  validationMode: FormValidationMode;
}
export const FormContext = createContext<FormContextValue | null>(null);
