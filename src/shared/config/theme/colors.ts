export const palette = {
  purple500: "#6115CD",
  purple600: "#4E11A4",
  pink100: "#FFBAD2",
  pink500: "#FF2B75",
  pink600: "#DE2465",
  gray100: "#F3F3F3",
  gray200: "#D4D4D4",
  gray600: "#666666",
  white: "#FFFFFF",
  magenta: "#DFD0F5",
  black900: "#111416",
};

export const colors = {
  background: palette.white,
  surface: palette.gray100,

  text: {
    primary: palette.black900,
    secondary: palette.gray600,
    inverse: palette.white,
    muted: palette.gray200,
  },

  accent: {
    default: palette.purple500,
    pressed: palette.purple600,
    disabled: palette.magenta,
  },

  border: {
    default: palette.gray200,
  },
};
