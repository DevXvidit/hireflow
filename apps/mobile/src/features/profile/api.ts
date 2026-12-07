import { apiClient } from '@/lib/api-client';
import type { ApiSuccess } from '@/types/api';
import type { User } from '@/types/user';

import type { PickedImage, UpdateProfileInput } from './schemas';

type UserResponse = ApiSuccess<{ user: User }>;

export async function updateProfile(input: UpdateProfileInput): Promise<User> {
  const { data } = await apiClient.patch<UserResponse>('/users/me', input);
  return data.data.user;
}

export async function uploadAvatar(image: PickedImage): Promise<User> {
  const type = image.mimeType ?? 'image/jpeg';
  const name = image.fileName ?? `avatar.${type.split('/')[1] ?? 'jpg'}`;
  const form = new FormData();
  form.append('avatar', { uri: image.uri, name, type } as unknown as Blob);

  const { data } = await apiClient.put<UserResponse>('/users/me/avatar', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60_000,
  });
  return data.data.user;
}

export async function removeAvatar(): Promise<User> {
  const { data } = await apiClient.delete<UserResponse>('/users/me/avatar');
  return data.data.user;
}
