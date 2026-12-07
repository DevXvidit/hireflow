import type { Request, Response } from 'express';
import { getAuth } from '../../middleware/auth';
import type { CreateJobInput, JobIdParams, ListJobsQuery, UpdateJobInput } from './jobs.schemas';
import * as jobsService from './jobs.service';

export async function list(_req: Request, res: Response) {
  const { items, meta } = await jobsService.listJobs(res.locals.query as ListJobsQuery);
  res.json({ data: items, meta });
}

export async function getById(_req: Request, res: Response) {
  const { id } = res.locals.params as JobIdParams;
  const job = await jobsService.getJobById(id);
  res.json({ data: job });
}

export async function create(req: Request, res: Response) {
  const job = await jobsService.createJob(getAuth(req).userId, req.body as CreateJobInput);
  res.status(201).json({ data: job });
}

export async function update(req: Request, res: Response) {
  const { id } = res.locals.params as JobIdParams;
  const job = await jobsService.updateJob(id, getAuth(req).userId, req.body as UpdateJobInput);
  res.json({ data: job });
}

export async function remove(req: Request, res: Response) {
  const { id } = res.locals.params as JobIdParams;
  await jobsService.deleteJob(id, getAuth(req).userId);
  res.json({ data: { id, deleted: true } });
}
