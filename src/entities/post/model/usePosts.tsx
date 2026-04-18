import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/postsApi";

export const usePosts = () => {
  return useInfiniteQuery({
    queryKey: ["posts"],
    initialPageParam: "",
    queryFn: ({ pageParam }) => fetchPosts(pageParam),
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
};
