import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import * as controller from './jobs.controller';
import { createJobSchema, jobIdParamsSchema, listJobsQuerySchema, updateJobSchema } from './jobs.schemas';

export const jobsRouter = Router();

const recruiterOnly = [requireAuth, requireRole('recruiter')];

jobsRouter.get('/', validate({ query: listJobsQuerySchema }), controller.list);
jobsRouter.get('/:id', validate({ params: jobIdParamsSchema }), controller.getById);
jobsRouter.post('/', ...recruiterOnly, validate({ body: createJobSchema }), controller.create);
jobsRouter.patch(
  '/:id',
  ...recruiterOnly,
  validate({ params: jobIdParamsSchema, body: updateJobSchema }),
  controller.update,
);
jobsRouter.delete('/:id', ...recruiterOnly, validate({ params: jobIdParamsSchema }), controller.remove);
