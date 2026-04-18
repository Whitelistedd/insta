import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Alert } from "react-native";
import { likePost } from "../api/likePost";

export const useLikePost = (initial: boolean, initialCount: number) => {
  const [liked, setLiked] = useState(initial);
  const [count, setCount] = useState(initialCount);

  const { mutate: toggleLike } = useMutation({
    mutationFn: likePost,
    onSuccess: () => {
      setLiked((prev) => !prev);
      setCount((prev) => (liked ? prev - 1 : prev + 1));
    },
    onError: (err) => Alert.alert(err.message),
  });

  return { liked, toggleLike, count };
};
