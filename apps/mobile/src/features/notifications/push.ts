import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

import { isExpoGo } from '@/lib/runtime';

export const JOBS_CHANNEL_ID = 'jobs';
export const isPushAvailable = !isExpoGo && Device.isDevice;

type NotificationsModule = typeof import('expo-notifications');

let modulePromise: Promise<NotificationsModule> | null = null;

export function loadNotifications(): Promise<NotificationsModule> {
  modulePromise ??= import('expo-notifications').then((Notifications) => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    return Notifications;
  });
  return modulePromise;
}

function getProjectId(): string | undefined {
  const extra = Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined;
  return extra?.eas?.projectId ?? Constants.easConfig?.projectId;
}

export async function getPushToken(): Promise<string | null> {
  if (!isPushAvailable) return null;

  const projectId = getProjectId();
  if (!projectId) {
    console.warn('Push notifications need an EAS project ID. Run `npx eas-cli init` in apps/mobile.');
    return null;
  }

  const Notifications = await loadNotifications();
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(JOBS_CHANNEL_ID, {
      name: 'New jobs',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  const granted = current.granted || (await Notifications.requestPermissionsAsync()).granted;
  if (!granted) return null;

  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  return data;
}
