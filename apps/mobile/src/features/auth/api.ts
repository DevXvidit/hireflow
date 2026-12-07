import { apiClient } from '@/lib/api-client';
import type { ApiSuccess } from '@/types/api';
import type { UserRole } from '@/constants/jobs';
import type { User } from '@/types/user';

import type { LoginInput, RegisterInput } from './schemas';

export type AuthResponse = { user: User; token: string };

export async function register(input: RegisterInput): Promise<AuthResponse> {
  const { data } = await apiClient.post<ApiSuccess<AuthResponse>>('/auth/register', input);
  return data.data;
}

export async function login(input: LoginInput): Promise<AuthResponse> {
  const { data } = await apiClient.post<ApiSuccess<AuthResponse>>('/auth/login', input);
  return data.data;
}

export async function googleLogin(input: { idToken: string; role: UserRole }): Promise<AuthResponse> {
  const { data } = await apiClient.post<ApiSuccess<AuthResponse>>('/auth/google', input);
  return data.data;
}

export async function getMe(): Promise<User> {
  const { data } = await apiClient.get<ApiSuccess<{ user: User }>>('/auth/me');
  return data.data.user;
}
