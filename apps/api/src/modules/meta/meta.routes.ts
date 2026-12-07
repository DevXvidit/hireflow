import { Router } from 'express';
import { JOB_CATEGORIES, JOB_CATEGORY_LABELS, JOB_TYPES, JOB_TYPE_LABELS } from '../../constants';

export const metaRouter = Router();

metaRouter.get('/', (_req, res) => {
  res.json({
    data: {
      categories: JOB_CATEGORIES.map((value) => ({ value, label: JOB_CATEGORY_LABELS[value] })),
      jobTypes: JOB_TYPES.map((value) => ({ value, label: JOB_TYPE_LABELS[value] })),
    },
  });
});
