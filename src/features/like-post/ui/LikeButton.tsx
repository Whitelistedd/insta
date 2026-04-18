import HeartOutline from "@/assets/icons/heart-outline.svg";
import Heart from "@/assets/icons/heart.svg";
import { ActionButton } from "@/shared/ui/ActionButton/ActionButton";
import { useLikePost } from "../model/useLikePost";

interface Props {
  initial: boolean;
  initialCount: number;
  postId: string;
}

export const LikeButton = ({ initial, initialCount, postId }: Props) => {
  const { liked, toggleLike, count } = useLikePost(initial, initialCount);

  return (
    <ActionButton
      icon={liked ? <Heart /> : <HeartOutline />}
      label={count}
      variant={liked ? "liked" : "normal"}
      onPress={() => toggleLike(postId)}
    />
  );
};
