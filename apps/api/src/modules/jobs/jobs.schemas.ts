import { z } from 'zod';
import { CURRENCIES, JOB_CATEGORIES, JOB_TYPES } from '../../constants';
import { objectIdSchema } from '../../utils/object-id';
import { paginationQuerySchema } from '../../utils/pagination';

export const listJobsQuerySchema = paginationQuerySchema.extend({
  q: z.string().trim().max(100).optional(),
  category: z.enum(JOB_CATEGORIES).optional(),
  type: z.enum(JOB_TYPES).optional(),
});
export type ListJobsQuery = z.infer<typeof listJobsQuerySchema>;

export const jobIdParamsSchema = z.object({ id: objectIdSchema });
export type JobIdParams = z.infer<typeof jobIdParamsSchema>;

const emailSchema = z.email();
const webUrlSchema = z.url({ protocol: /^https?$/ });

export const applyToSchema = z
  .string()
  .trim()
  .min(1, 'Add an email or a link where candidates can apply')
  .max(200)
  .refine(
    (value) => emailSchema.safeParse(value).success || webUrlSchema.safeParse(value).success,
    'Enter an email address or a link starting with https://',
  );

const amountSchema = z.number().int().min(0).max(1_000_000_000);

const salarySchema = z
  .object({ min: amountSchema, max: amountSchema, currency: z.enum(CURRENCIES).default('INR') })
  .refine((salary) => salary.max >= salary.min, { message: 'Max salary must be at least the min', path: ['max'] });

export const createJobSchema = z.object({
  title: z.string().trim().min(3).max(100),
  company: z.string().trim().min(2).max(100),
  description: z.string().trim().min(30).max(5000),
  location: z.string().trim().min(2).max(100),
  type: z.enum(JOB_TYPES),
  category: z.enum(JOB_CATEGORIES),
  salary: salarySchema,
  applyTo: applyToSchema,
});
export type CreateJobInput = z.infer<typeof createJobSchema>;

export const updateJobSchema = createJobSchema
  .partial()
  .refine((input) => Object.keys(input).length > 0, 'Send at least one field to update');
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
