import { actionButton } from "@/shared/config/theme/actionButton";
import React from "react";
import { Pressable, Text, View } from "react-native";

type Variant = keyof typeof actionButton;

type Props = {
  icon: React.ReactNode;
  label: string | number;
  variant?: Variant;
  disabled?: boolean;
  onPress?: () => void;
};

export const ActionButton = ({
  icon,
  label,
  variant = "normal",
  disabled,
  onPress,
}: Props) => {
  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => {
        const state = disabled ? "disabled" : pressed ? "pressed" : "default";

        const token = actionButton[variant][state];

        return (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              paddingVertical: 7,
              paddingHorizontal: 10,
              borderRadius: 999,
              backgroundColor: token.bg,
              opacity: disabled ? 0.5 : 1,
            }}
          >
            <View>{icon}</View>

            <Text
              style={{ color: token.text, fontSize: 13, fontWeight: "600" }}
            >
              {label}
            </Text>
          </View>
        );
      }}
    </Pressable>
  );
};
