import { useState } from "react";

export const useCommentPost = (initialCount: number) => {
  const [count] = useState(initialCount);

  const handleComment = () => {};

  return { handleComment, count };
};
