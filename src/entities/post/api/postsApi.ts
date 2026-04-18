import { api } from "@/shared/api/axios";

export const fetchPosts = async (cursor?: string) => {
  const res = await api.get("/posts", {
    params: { cursor },
  });

  return res.data.data;
};
