import type { Currency, JobCategory, JobType } from '@/constants/jobs';

export type Salary = { min: number; max: number; currency: Currency };

export type JobSummary = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  category: JobCategory;
  salary: Salary;
  postedBy: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
};

export type JobDetail = JobSummary & {
  description: string;
  applyTo: string;
};

export type JobInput = Pick<
  JobDetail,
  'title' | 'company' | 'description' | 'location' | 'type' | 'category' | 'salary' | 'applyTo'
>;
