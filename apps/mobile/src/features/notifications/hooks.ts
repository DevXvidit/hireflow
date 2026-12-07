import { router } from 'expo-router';
import type { NotificationResponse } from 'expo-notifications';
import { useEffect } from 'react';

import { registerPushToken, unregisterPushToken } from './api';
import { getPushToken, isPushAvailable, loadNotifications } from './push';

let registeredToken: string | null = null;
const handledResponses = new Set<string>();

function openFromNotification(response: NotificationResponse) {
  const id = response.notification.request.identifier;
  if (handledResponses.has(id)) return;
  handledResponses.add(id);

  const { jobId } = response.notification.request.content.data as { jobId?: unknown };
  if (typeof jobId === 'string') router.push(`/jobs/${jobId}`);
}

export function usePushNotifications(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !isPushAvailable) return;
    let active = true;

    getPushToken()
      .then(async (token) => {
        if (!token || !active) return;
        await registerPushToken(token);
        registeredToken = token;
      })
      .catch((error: unknown) => console.warn('Push notification setup failed', error));

    return () => {
      active = false;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !isPushAvailable) return;
    let active = true;
    let subscription: { remove: () => void } | undefined;

    void loadNotifications().then((Notifications) => {
      if (!active) return;
      const last = Notifications.getLastNotificationResponse();
      if (last) openFromNotification(last);
      subscription = Notifications.addNotificationResponseReceivedListener(openFromNotification);
    });

    return () => {
      active = false;
      subscription?.remove();
    };
  }, [enabled]);
}

export async function unregisterCurrentPushToken(): Promise<void> {
  if (!registeredToken) return;
  const token = registeredToken;
  registeredToken = null;
  await unregisterPushToken(token).catch((error: unknown) =>
    console.warn('Failed to remove push token', error),
  );
}
