import type { Request, Response } from 'express';
import { getAuth } from '../../middleware/auth';
import type { PaginationQuery } from '../../utils/pagination';
import type { BookmarkParams } from './bookmarks.schemas';
import * as bookmarksService from './bookmarks.service';

export async function list(req: Request, res: Response) {
  const { userId } = getAuth(req);
  const { items, meta } = await bookmarksService.listSavedJobs(userId, res.locals.query as PaginationQuery);
  res.json({ data: items, meta });
}

export async function ids(req: Request, res: Response) {
  const jobIds = await bookmarksService.listSavedJobIds(getAuth(req).userId);
  res.json({ data: jobIds });
}

export async function save(req: Request, res: Response) {
  const { jobId } = res.locals.params as BookmarkParams;
  await bookmarksService.saveJob(getAuth(req).userId, jobId);
  res.json({ data: { jobId, saved: true } });
}

export async function remove(req: Request, res: Response) {
  const { jobId } = res.locals.params as BookmarkParams;
  await bookmarksService.unsaveJob(getAuth(req).userId, jobId);
  res.json({ data: { jobId, saved: false } });
}
