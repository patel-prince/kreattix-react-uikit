import { Input as InputBase } from "./Input";
import { InputPassword } from "./InputPassword";

export const Input = Object.assign(InputBase, { Password: InputPassword });
export type {
  InputClassNames,
  InputOwnProps,
  InputProps,
  InputRadius,
  InputSize,
  InputVariant,
} from "./Input";
export type { InputPasswordProps } from "./InputPassword";
