import { PAGINATION } from '@/constants/jobs';
import { apiClient } from '@/lib/api-client';
import type { ApiSuccess, Paginated } from '@/types/api';
import type { JobSummary } from '@/types/job';

export async function getSavedJobs(page: number): Promise<Paginated<JobSummary>> {
  const { data } = await apiClient.get<ApiSuccess<JobSummary[]>>('/bookmarks', {
    params: { page, limit: PAGINATION.defaultLimit },
  });
  if (!data.meta) throw new Error('Missing pagination meta');
  return { items: data.data, meta: data.meta };
}

export async function getSavedJobIds(): Promise<string[]> {
  const { data } = await apiClient.get<ApiSuccess<string[]>>('/bookmarks/ids');
  return data.data;
}

export async function saveJob(jobId: string): Promise<void> {
  await apiClient.put(`/bookmarks/${encodeURIComponent(jobId)}`);
}

export async function unsaveJob(jobId: string): Promise<void> {
  await apiClient.delete(`/bookmarks/${encodeURIComponent(jobId)}`);
}
