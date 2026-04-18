import { spacing } from "@/shared/config/spacing";
import { Image, StyleSheet, Text, View } from "react-native";

export const NotFound = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/not-found.png")}
        style={styles.image}
      />
      <Text style={styles.title}>Not Found</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
  },
});
