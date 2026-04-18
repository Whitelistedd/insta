import { spacing } from "@/shared/config/spacing";
import { colors } from "@/shared/config/theme/colors";
import { typography } from "@/shared/config/typography";
import { ExpandableText } from "@/shared/ui/ExpandableText/ExpandableText";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Post } from "../../model/types";
import { PostOverlay } from "./PostOverlay";

interface Props {
  post: Post;
}

export const PostContent = ({ post }: Props) => {
  console.log(post);
  return (
    <View style={styles.container}>
      <View style={styles.image}>
        <Image style={styles.image} source={{ uri: post.coverUrl }} />

        {post.tier === "paid" && <PostOverlay />}
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, typography.title]}>{post.title}</Text>
        {post.body && (
          <ExpandableText
            style={[styles.body, typography.body]}
            text={post.body}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    position: "relative",
  },
  image: {
    width: "100%",
    height: 393,
  },
  content: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  title: {},
  body: {
    color: colors.text.primary,
  },
});
