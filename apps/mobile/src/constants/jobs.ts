// Fallback values. Categories and job types are fetched from the API (GET /api/v1/meta) once that exists.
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
