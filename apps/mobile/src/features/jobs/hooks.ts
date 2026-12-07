import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { FALLBACK_JOB_META } from '@/constants/jobs';
import { uniqueById } from '@/lib/unique-by-id';
import type { JobInput } from '@/types/job';

import { createJob, deleteJob, getJob, getJobMeta, getJobs, updateJob, type JobFilters } from './api';

export const jobKeys = {
  all: ['jobs'] as const,
  lists: () => [...jobKeys.all, 'list'] as const,
  list: (filters: JobFilters) => [...jobKeys.lists(), filters] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
  meta: () => [...jobKeys.all, 'meta'] as const,
};

export function useJobsFeed(filters: JobFilters) {
  const query = useInfiniteQuery({
    queryKey: jobKeys.list(filters),
    queryFn: ({ pageParam }) => getJobs(filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined),
    placeholderData: keepPreviousData,
  });

  const jobs = uniqueById(query.data?.pages.flatMap((page) => page.items) ?? []);
  const total = query.data?.pages[0]?.meta.total ?? 0;

  return { ...query, jobs, total };
}

export function useJobMeta() {
  return useQuery({
    queryKey: jobKeys.meta(),
    queryFn: getJobMeta,
    staleTime: Infinity,
    placeholderData: FALLBACK_JOB_META,
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => getJob(id),
    enabled: id.length > 0,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      queryClient.setQueryData(jobKeys.detail(job.id), job);
      void queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
  });
}

export function useUpdateJob(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: JobInput) => updateJob(id, input),
    onSuccess: (job) => {
      queryClient.setQueryData(jobKeys.detail(job.id), job);
      void queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteJob,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: jobKeys.lists() }),
  });
}
