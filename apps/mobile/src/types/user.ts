import type { UserRole } from '@/constants/jobs';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
};
