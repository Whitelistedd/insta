import { CommentButton } from "@/features/comment-post/ui/CommentButton";
import { LikeButton } from "@/features/like-post/ui/LikeButton";
import { spacing } from "@/shared/config/spacing";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Post } from "../../model/types";

interface Props {
  post: Post;
}

export const PostFooter = ({ post }: Props) => {
  return (
    <View style={styles.container}>
      <LikeButton
        postId={post.id}
        initial={post.isLiked}
        initialCount={post.likesCount}
      />

      <CommentButton initialCount={post.commentsCount} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
});
