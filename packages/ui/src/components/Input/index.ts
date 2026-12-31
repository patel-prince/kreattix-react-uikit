import { Input as InputBase } from "./Input";
import { InputPassword } from "./InputPassword";
import { InputOTP } from "./InputOTP";

export const Input = Object.assign(InputBase, { Password: InputPassword, OTP: InputOTP });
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
