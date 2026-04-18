import {
  buttonTokens,
  ButtonVariant,
} from "@/shared/config/theme/buttonTokens";
import { typography } from "@/shared/config/typography";
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  Text,
  ViewStyle,
} from "react-native";

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
};

export const Button = ({
  title,
  onPress,
  loading,
  disabled,
  variant = "primary",
  style,
}: Props) => {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => {
        const state = isDisabled ? "disabled" : pressed ? "pressed" : "default";

        const token = buttonTokens[variant][state];

        return [
          {
            backgroundColor: token.background,
            paddingVertical: 10,
            paddingHorizontal: 32,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
            opacity: isDisabled ? 0.7 : 1,
          },
          style,
        ];
      }}
    >
      {({ pressed }) => {
        const state = isDisabled ? "disabled" : pressed ? "pressed" : "default";

        const token = buttonTokens[variant][state];

        return loading ? (
          <ActivityIndicator color={token.text} />
        ) : (
          <Text
            style={{
              color: token.text,
              ...typography.button,
            }}
          >
            {title}
          </Text>
        );
      }}
    </Pressable>
  );
};
