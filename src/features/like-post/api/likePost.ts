import { api } from "@/shared/api/axios";

export const likePost = async (id?: string) => {
  const res = await api.post(`/posts/${id}/like`);

  return res.data;
};
