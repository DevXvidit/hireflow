import { ApiError } from '../../utils/api-error';
import { buildMeta, toSkip, type PaginationQuery } from '../../utils/pagination';
import type { JobDocument } from '../jobs/job.model';
import { Job } from '../jobs/job.model';
import { Bookmark } from './bookmark.model';

export async function listSavedJobs(userId: string, query: PaginationQuery) {
  const filter = { user: userId };
  const [bookmarks, total] = await Promise.all([
    Bookmark.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(toSkip(query))
      .limit(query.limit)
      .populate<{ job: JobDocument | null }>({
        path: 'job',
        select: '-description',
        populate: { path: 'postedBy', select: 'name' },
      }),
    Bookmark.countDocuments(filter),
  ]);

  const items = bookmarks.flatMap((bookmark) => (bookmark.job ? [bookmark.job] : []));
  return { items, meta: buildMeta(query, total) };
}

export async function listSavedJobIds(userId: string): Promise<string[]> {
  const bookmarks = await Bookmark.find({ user: userId }).sort({ createdAt: -1 }).select('job').lean();
  return bookmarks.map((bookmark) => String(bookmark.job));
}

export async function saveJob(userId: string, jobId: string): Promise<void> {
  const jobExists = await Job.exists({ _id: jobId });
  if (!jobExists) throw ApiError.notFound('This job is no longer available');

  try {
    await Bookmark.updateOne(
      { user: userId, job: jobId },
      { $setOnInsert: { user: userId, job: jobId } },
      { upsert: true },
    );
  } catch (err) {
    if (!isDuplicateKeyError(err)) throw err;
  }
}

export async function unsaveJob(userId: string, jobId: string): Promise<void> {
  await Bookmark.deleteOne({ user: userId, job: jobId });
}

function isDuplicateKeyError(err: unknown): boolean {
  return typeof err === 'object' && err !== null && (err as { code?: unknown }).code === 11000;
}
