import { spacing } from "@/shared/config/spacing";
import { typography } from "@/shared/config/typography";
import { Button } from "@/shared/ui/Button/Button";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export const NotFoundScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/not-found.png")}
        style={styles.image}
      />
      <Text style={[typography.title, styles.title]}>
        По вашему запросу ничего не найдено
      </Text>
      <Button onPress={() => router.replace("/")} title="На главную" />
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
