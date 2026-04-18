import { usePosts } from "@/entities/post/model/usePosts";
import { PostCard } from "@/entities/post/ui/PostCard/PostCard";
import { spacing } from "@/shared/config/spacing";
import { ErrorState } from "@/shared/ui/ErrorState/ErrorState";
import { Loader } from "@/shared/ui/Loader/Loader";
import { Redirect } from "expo-router";
import { FlatList } from "react-native";

export const FeedScreen = () => {
  const { data, isLoading, isError, fetchNextPage, refetch, isRefetching } =
    usePosts();

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState onRetry={refetch} />;

  const posts = data?.pages.flatMap((p) => p.posts) || [];

  if (posts?.length === 0) return <Redirect href={"/not-found"} />;

  return (
    <FlatList
      data={posts}
      onRefresh={refetch}
      refreshing={isRefetching}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      onEndReached={() => fetchNextPage()}
      onEndReachedThreshold={0.5}
      contentContainerStyle={{ gap: spacing.lg }}
    />
  );
};
