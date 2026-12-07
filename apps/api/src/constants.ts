export const USER_ROLES = ['candidate', 'recruiter'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const JOB_TYPES = ['full-time', 'part-time', 'contract', 'internship', 'remote'] as const;
export type JobType = (typeof JOB_TYPES)[number];

export const JOB_CATEGORIES = [
  'engineering',
  'design',
  'marketing',
  'sales',
  'product',
  'operations',
  'other',
] as const;
export type JobCategory = (typeof JOB_CATEGORIES)[number];

export const PAGINATION = { defaultLimit: 20, maxLimit: 50 } as const;

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  internship: 'Internship',
  remote: 'Remote',
};

export const JOB_CATEGORY_LABELS: Record<JobCategory, string> = {
  engineering: 'Engineering',
  design: 'Design',
  marketing: 'Marketing',
  sales: 'Sales',
  product: 'Product',
  operations: 'Operations',
  other: 'Other',
};

export const CURRENCIES = ['INR', 'USD'] as const;
export type Currency = (typeof CURRENCIES)[number];
