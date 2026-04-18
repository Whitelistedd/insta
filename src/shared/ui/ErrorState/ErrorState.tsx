import { spacing } from "@/shared/config/spacing";
import { typography } from "@/shared/config/typography";
import { Button } from "@/shared/ui/Button/Button";
import { Image, StyleSheet, Text, View } from "react-native";

interface Props {
  onRetry: () => void;
}

export const ErrorState = ({ onRetry }: Props) => {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/not-found.png")}
        style={styles.image}
      />
      <Text style={[typography.title, styles.title]}>
        Не удалось загрузить публикацию
      </Text>
      <Button onPress={() => onRetry()} title="Повторить" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    justifyContent: "center",
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  image: {
    width: 120,
    height: 120,
    alignSelf: "center",
  },
  title: {
    alignSelf: "center",
  },
});
