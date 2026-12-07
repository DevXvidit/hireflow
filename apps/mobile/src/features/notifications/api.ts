import { apiClient } from '@/lib/api-client';

export async function registerPushToken(token: string): Promise<void> {
  await apiClient.put('/users/me/push-token', { token });
}

export async function unregisterPushToken(token: string): Promise<void> {
  await apiClient.delete('/users/me/push-token', { data: { token } });
}
