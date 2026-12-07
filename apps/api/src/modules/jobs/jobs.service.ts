import type { QueryFilter } from 'mongoose';
import { ApiError } from '../../utils/api-error';
import { buildMeta, toSkip } from '../../utils/pagination';
import { Job, type JobFields } from './job.model';
import { Bookmark } from '../bookmarks/bookmark.model';
import { notifyNewJob } from '../notifications/notifications.service';
import type { CreateJobInput, ListJobsQuery, UpdateJobInput } from './jobs.schemas';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function listJobs(query: ListJobsQuery) {
  const filter: QueryFilter<JobFields> = {};
  if (query.category) filter.category = query.category;
  if (query.type) filter.type = query.type;
  if (query.q) {
    const pattern = new RegExp(escapeRegex(query.q), 'i');
    filter.$or = [{ title: pattern }, { company: pattern }, { location: pattern }];
  }

  const [items, total] = await Promise.all([
    Job.find(filter)
      .select('-description')
      .sort({ createdAt: -1, _id: -1 })
      .skip(toSkip(query))
      .limit(query.limit)
      .populate('postedBy', 'name'),
    Job.countDocuments(filter),
  ]);

  return { items, meta: buildMeta(query, total) };
}

export async function getJobById(id: string) {
  const job = await Job.findById(id).populate('postedBy', 'name');
  if (!job) throw ApiError.notFound('This job is no longer available');
  return job;
}

export async function createJob(userId: string, input: CreateJobInput) {
  const job = await Job.create({ ...input, postedBy: userId });
  notifyNewJob({ id: job.id, title: job.title, company: job.company, location: job.location }).catch((err: unknown) =>
    console.error('Failed to send new job notifications', err),
  );
  return job.populate('postedBy', 'name');
}

async function findOwnedJob(id: string, userId: string) {
  const job = await Job.findById(id);
  if (!job) throw ApiError.notFound('This job is no longer available');
  if (String(job.postedBy) !== userId) throw ApiError.forbidden('You can only change jobs you posted');
  return job;
}

export async function updateJob(id: string, userId: string, input: UpdateJobInput) {
  const job = await findOwnedJob(id, userId);
  job.set(input);
  await job.save();
  return job.populate('postedBy', 'name');
}

export async function deleteJob(id: string, userId: string): Promise<void> {
  const job = await findOwnedJob(id, userId);
  await Promise.all([job.deleteOne(), Bookmark.deleteMany({ job: job._id })]);
}
