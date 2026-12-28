import { useInfiniteQuery } from "@tanstack/react-query";
import { getNotifications } from "@helu/api";
import { useNotificationsCore } from "@helu/api/hooks";
import type { Notification } from "@helu/api";

const LIMIT = 20;

export function useNotificationsScreen() {
  const query = useInfiniteQuery({
    queryKey: ["notifications"],
    queryFn: ({ pageParam = 1 }) =>
      getNotifications({ page: pageParam as number, limit: LIMIT }),
    initialPageParam: 1,
    // The bell reads another query (["notifications", page]): without this, an inbox cached empty
    // stayed «Sin notificaciones» for 5 min (staleTime) while the bell showed unread ones.
    refetchOnMount: "always",
    getNextPageParam: (lastPage, allPages) => {
      const fetched = allPages.length * LIMIT;
      return fetched < lastPage.total ? allPages.length + 1 : undefined;
    },
  });

  const notifications: Notification[] =
    query.data?.pages.flatMap((p) => p.items) ?? [];

  const core = useNotificationsCore({
    notifications,
    refetch: query.refetch,
  });

  return {
    ...core,
    notifications,
    isLoading: query.isLoading,
    isError: query.isError && !query.data,
    isRefetching: query.isRefetching && !query.isFetchingNextPage,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    refetch: query.refetch,
  };
}
