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

export const CURRENCIES = ['INR', 'USD'] as const;
export type Currency = (typeof CURRENCIES)[number];

export type Option<T extends string> = { value: T; label: string };

export function labelFor<T extends string>(options: Option<T>[], value: T): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

export const FALLBACK_JOB_META: { categories: Option<JobCategory>[]; jobTypes: Option<JobType>[] } = {
  categories: [
    { value: 'engineering', label: 'Engineering' },
    { value: 'design', label: 'Design' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'product', label: 'Product' },
    { value: 'operations', label: 'Operations' },
    { value: 'other', label: 'Other' },
  ],
  jobTypes: [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
    { value: 'remote', label: 'Remote' },
  ],
};
