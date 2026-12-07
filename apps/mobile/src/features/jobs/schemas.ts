import { z } from 'zod';

import { CURRENCIES, JOB_CATEGORIES, JOB_TYPES } from '@/constants/jobs';
import type { JobDetail, JobInput } from '@/types/job';

const emailSchema = z.email();
const webUrlSchema = z.url({ protocol: /^https?$/ });

export function isEmailAddress(value: string): boolean {
  return emailSchema.safeParse(value).success;
}

const amountSchema = z
  .string()
  .trim()
  .min(1, 'Required')
  .regex(/^\d+$/, 'Whole numbers only')
  .transform(Number)
  .pipe(z.number().max(1_000_000_000, 'That number is too large'));

export const jobFormSchema = z
  .object({
    title: z.string().trim().min(3, 'Title must be at least 3 characters').max(100),
    company: z.string().trim().min(2, 'Company must be at least 2 characters').max(100),
    location: z.string().trim().min(2, 'Location must be at least 2 characters').max(100),
    type: z.enum(JOB_TYPES, 'Pick a job type'),
    category: z.enum(JOB_CATEGORIES, 'Pick a category'),
    currency: z.enum(CURRENCIES),
    salaryMin: amountSchema,
    salaryMax: amountSchema,
    applyTo: z
      .string()
      .trim()
      .min(1, 'Add an email or a link where candidates can apply')
      .max(200)
      .refine(
        (value) => isEmailAddress(value) || webUrlSchema.safeParse(value).success,
        'Enter an email address or a link starting with https://',
      ),
    description: z.string().trim().min(30, 'Description must be at least 30 characters').max(5000),
  })
  .refine((values) => values.salaryMax >= values.salaryMin, {
    message: 'Max must be at least the min',
    path: ['salaryMax'],
  });

export type JobFormValues = z.input<typeof jobFormSchema>;
export type JobFormOutput = z.output<typeof jobFormSchema>;

export const EMPTY_JOB_FORM: JobFormValues = {
  title: '',
  company: '',
  location: '',
  type: 'full-time',
  category: 'engineering',
  currency: 'INR',
  salaryMin: '',
  salaryMax: '',
  applyTo: '',
  description: '',
};

export function toJobInput({ salaryMin, salaryMax, currency, ...rest }: JobFormOutput): JobInput {
  return { ...rest, salary: { min: salaryMin, max: salaryMax, currency } };
}

export function toJobFormValues(job: JobDetail): JobFormValues {
  return {
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    category: job.category,
    currency: job.salary.currency,
    salaryMin: String(job.salary.min),
    salaryMax: String(job.salary.max),
    applyTo: job.applyTo,
    description: job.description,
  };
}
