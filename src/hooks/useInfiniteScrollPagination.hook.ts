import {
  PaginatedfuncArgs,
  PaginatedResponseType,
} from '@/types/shared/infinite-scroll-pagination.type';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export const useInfiniteScrollPagination = <T>(args: {
  limit: number;
  fetchFunction: (params: PaginatedfuncArgs) => Promise<PaginatedResponseType<T>>;
  queryKey: string | string[];
  searchKey?: string;
  fetchFunctionParams?: Record<string, any>;
  enabled?: boolean;
}) => {
  const {
    limit,
    fetchFunction,
    queryKey,
    searchKey,
    fetchFunctionParams = {},
    enabled = true,
  } = args;

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, isLoading } =
    useInfiniteQuery({
      queryKey: Array.isArray(queryKey) ? queryKey : [queryKey],
      queryFn: ({ pageParam }) =>
        fetchFunction({
          page: pageParam,
          limit,
          searchKey,
          ...fetchFunctionParams,
        } as PaginatedfuncArgs),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        if (lastPage.meta.currentPage < lastPage.meta.totalPages) {
          return lastPage.meta.currentPage + 1;
        }
        return undefined;
      },
      enabled,
    });

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;

      if (isNearBottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const flattenedData = data?.pages.flatMap((page) => page.data) || [];

  return { data: flattenedData, refetch, isLoading };
};
