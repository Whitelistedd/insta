import Money from "@/assets/icons/money.svg";
import { spacing } from "@/shared/config/spacing";
import { colors } from "@/shared/config/theme/colors";
import { typography } from "@/shared/config/typography";
import { Button } from "@/shared/ui/Button/Button";
import { BlurView } from "expo-blur";
import { StyleSheet, Text, View } from "react-native";

export const PostOverlay = () => {
  return (
    <BlurView
      experimentalBlurMethod="dimezisBlurView"
      intensity={100}
      tint="dark"
      style={styles.overlay}
    >
      <View style={styles.container}>
        <View style={styles.moneyIcon}>
          <Money />
        </View>
        <Text style={[styles.overlayText, typography.body]}>
          Контент скрыт пользователем. Доступ откроется после доната
        </Text>
        <Button title="Отправить донат" />
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
  container: {
    gap: spacing.sm,
    maxWidth: 240,
  },
  moneyIcon: {
    backgroundColor: colors.accent.default,
    padding: spacing.md,
    borderRadius: spacing.md,
    alignSelf: "center",
  },
  overlayText: {
    color: colors.text.inverse,
    textAlign: "center",
  },
});
