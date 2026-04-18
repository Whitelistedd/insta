import { colors, palette } from "./colors";

export const actionButton = {
  normal: {
    default: {
      bg: "#EFF2F7",
      text: colors.text.secondary,
    },
    pressed: {
      bg: "#D4D4D4",
      text: colors.text.secondary,
    },
    disabled: {
      bg: "transparent",
      text: colors.text.primary,
    },
  },
  liked: {
    default: {
      bg: palette.pink500,
      text: colors.text.inverse,
    },
    pressed: {
      bg: palette.pink600,
      text: colors.text.inverse,
    },
    disabled: {
      bg: palette.pink100,
      text: colors.text.inverse,
    },
  },
};
