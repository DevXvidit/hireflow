import type { JobCategory, JobType, Option } from '@/constants/jobs';
import { PAGINATION } from '@/constants/jobs';
import { apiClient } from '@/lib/api-client';
import type { ApiSuccess, Paginated } from '@/types/api';
import type { JobDetail, JobInput, JobSummary } from '@/types/job';

export type JobFilters = { q?: string; category?: JobCategory; type?: JobType };

export type JobMeta = { categories: Option<JobCategory>[]; jobTypes: Option<JobType>[] };

export async function getJobs(filters: JobFilters, page: number): Promise<Paginated<JobSummary>> {
  const { data } = await apiClient.get<ApiSuccess<JobSummary[]>>('/jobs', {
    params: {
      page,
      limit: PAGINATION.defaultLimit,
      q: filters.q || undefined,
      category: filters.category,
      type: filters.type,
    },
  });
  if (!data.meta) throw new Error('Missing pagination meta');
  return { items: data.data, meta: data.meta };
}

export async function getJobMeta(): Promise<JobMeta> {
  const { data } = await apiClient.get<ApiSuccess<JobMeta>>('/meta');
  return data.data;
}

export async function getJob(id: string): Promise<JobDetail> {
  const { data } = await apiClient.get<ApiSuccess<JobDetail>>(`/jobs/${encodeURIComponent(id)}`);
  return data.data;
}

export async function createJob(input: JobInput): Promise<JobDetail> {
  const { data } = await apiClient.post<ApiSuccess<JobDetail>>('/jobs', input);
  return data.data;
}

export async function updateJob(id: string, input: JobInput): Promise<JobDetail> {
  const { data } = await apiClient.patch<ApiSuccess<JobDetail>>(`/jobs/${encodeURIComponent(id)}`, input);
  return data.data;
}

export async function deleteJob(id: string): Promise<void> {
  await apiClient.delete(`/jobs/${encodeURIComponent(id)}`);
}
