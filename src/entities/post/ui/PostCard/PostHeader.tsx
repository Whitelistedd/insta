import { spacing } from "@/shared/config/spacing";
import { typography } from "@/shared/config/typography";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Post } from "../../model/types";

interface Props {
  post: Post;
}

export const PostHeader = ({ post }: Props) => {
  const { author } = post;
  return (
    <View style={styles.container}>
      <Image source={{ uri: author?.avatarUrl }} style={styles.avatar} />

      <View>
        <Text style={[typography.title, styles.displayName]}>
          {author?.displayName}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
  },
  content: {
    gap: spacing.xs,
  },
  displayName: {
    fontSize: 15,
  },
});
