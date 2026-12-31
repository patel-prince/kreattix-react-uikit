import { Input as InputBase } from "./Input";
import { InputPassword } from "./InputPassword";
import { InputOTP } from "./InputOTP";
import { InputNumber } from "./InputNumber";

export const Input = Object.assign(InputBase, {
  Password: InputPassword,
  OTP: InputOTP,
  Number: InputNumber,
});
export type {
  InputClassNames,
  InputOwnProps,
  InputProps,
  InputRadius,
  InputSize,
  InputVariant,
} from "./Input";
export type { InputPasswordProps } from "./InputPassword";
export type { InputOTPProps, InputOTPMode, InputOTPOwnProps } from "./InputOTP";
export type { InputNumberProps, InputNumberOwnProps } from "./InputNumber";
