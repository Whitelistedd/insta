import { colors } from "./colors";

export type ButtonVariant = "primary";

export type ButtonState = "default" | "pressed" | "disabled";

export const buttonTokens = {
  primary: {
    default: {
      background: colors.accent.default,
      text: colors.text.inverse,
    },
    pressed: {
      background: colors.accent.pressed,
      text: colors.text.inverse,
    },
    disabled: {
      background: colors.accent.disabled,
      text: colors.text.muted,
    },
  },
} as const;
