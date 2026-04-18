import { spacing } from "@/shared/config/spacing";
import { colors } from "@/shared/config/theme/colors";
import { StyleSheet, View } from "react-native";
import { Post } from "../../model/types";
import { PostContent } from "./PostContent";
import { PostFooter } from "./PostFooter";
import { PostHeader } from "./PostHeader";

export type Props = {
  post: Post;
};

export const PostCard = ({ post }: Props) => {
  return (
    <View style={styles.container}>
      <PostHeader post={post} />
      <PostContent post={post} />
      <PostFooter post={post} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
    gap: spacing.lg,
    backgroundColor: colors.background,
  },
});
