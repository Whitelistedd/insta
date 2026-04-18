import { TextStyle } from "react-native";

export const typography: Record<string, TextStyle> = {
  button: {
    fontFamily: "Manrope_600SemiBold",
    fontSize: 15,
    lineHeight: 26,
  },

  actionButton: {
    fontFamily: "Manrope_700Bold",
    fontSize: 13,
    lineHeight: 18,
  },

  title: {
    fontFamily: "Manrope_700Bold",
    fontSize: 18,
  },

  body: {
    fontFamily: "Manrope_500Regular",
    fontSize: 15,
  },

  caption: {
    fontFamily: "Manrope_500Medium",
    fontSize: 13,
  },
};
