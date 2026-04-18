import Comment from "@/assets/icons/comment.svg";
import { ActionButton } from "@/shared/ui/ActionButton/ActionButton";
import { useCommentPost } from "../model/useComentPost";

interface Props {
  initialCount: number;
}

export const CommentButton = ({ initialCount }: Props) => {
  const { handleComment, count } = useCommentPost(initialCount);

  return (
    <ActionButton icon={<Comment />} label={count} onPress={handleComment} />
  );
};
