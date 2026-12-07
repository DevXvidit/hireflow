import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query';

import { uniqueById } from '@/lib/unique-by-id';
import type { Paginated } from '@/types/api';
import type { JobSummary } from '@/types/job';

import { getSavedJobIds, getSavedJobs, saveJob, unsaveJob } from './api';

export const bookmarkKeys = {
  all: ['bookmarks'] as const,
  ids: () => [...bookmarkKeys.all, 'ids'] as const,
  list: () => [...bookmarkKeys.all, 'list'] as const,
};

type SavedJobsData = InfiniteData<Paginated<JobSummary>, number>;
type ToggleVariables = { jobId: string; save: boolean };

export function useIsJobSaved(jobId: string) {
  return useQuery({
    queryKey: bookmarkKeys.ids(),
    queryFn: getSavedJobIds,
    select: (ids) => ids.includes(jobId),
  });
}

export function useSavedJobs() {
  const query = useInfiniteQuery({
    queryKey: bookmarkKeys.list(),
    queryFn: ({ pageParam }) => getSavedJobs(pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined),
  });

  const jobs = uniqueById(query.data?.pages.flatMap((page) => page.items) ?? []);
  const total = query.data?.pages[0]?.meta.total ?? 0;

  return { ...query, jobs, total };
}

function withoutJob(data: SavedJobsData | undefined, jobId: string): SavedJobsData | undefined {
  if (!data) return data;
  const found = data.pages.some((page) => page.items.some((job) => job.id === jobId));
  if (!found) return data;
  return {
    ...data,
    pages: data.pages.map((page) => ({
      items: page.items.filter((job) => job.id !== jobId),
      meta: { ...page.meta, total: Math.max(0, page.meta.total - 1) },
    })),
  };
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: bookmarkKeys.all,
    mutationFn: ({ jobId, save }: ToggleVariables) => (save ? saveJob(jobId) : unsaveJob(jobId)),
    onMutate: async ({ jobId, save }) => {
      await queryClient.cancelQueries({ queryKey: bookmarkKeys.all });
      const previousIds = queryClient.getQueryData<string[]>(bookmarkKeys.ids());
      const previousList = queryClient.getQueryData<SavedJobsData>(bookmarkKeys.list());

      queryClient.setQueryData<string[]>(bookmarkKeys.ids(), (ids = []) => {
        const rest = ids.filter((id) => id !== jobId);
        return save ? [jobId, ...rest] : rest;
      });
      if (!save) queryClient.setQueryData<SavedJobsData>(bookmarkKeys.list(), (data) => withoutJob(data, jobId));

      return { previousIds, previousList };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData(bookmarkKeys.ids(), context?.previousIds);
      queryClient.setQueryData(bookmarkKeys.list(), context?.previousList);
    },
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: bookmarkKeys.all }) === 1) {
        void queryClient.invalidateQueries({ queryKey: bookmarkKeys.all });
      }
    },
  });
}

export function useRefreshSavedJobs() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: bookmarkKeys.all });
}
