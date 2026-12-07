import '@/features/auth/setup';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useCallback, useEffect, useState } from 'react';

import { BrandSplash } from '@/components/ui/brand-splash';
import { DialogHost } from '@/components/ui/dialog';
import { Colors, FontFiles } from '@/constants/theme';
import { useAuthStore } from '@/features/auth/store';
import { usePushNotifications } from '@/features/notifications/hooks';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { queryClient } from '@/lib/query-client';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const status = useAuthStore((s) => s.status);
  const hasSeenOnboarding = useAuthStore((s) => s.hasSeenOnboarding);
  const isRecruiter = useAuthStore((s) => s.user?.role === 'recruiter');
  const isCandidate = useAuthStore((s) => s.user?.role === 'candidate');
  const hydrate = useAuthStore((s) => s.hydrate);
  const [fontsLoaded, fontError] = useFonts(FontFiles);
  const [showBrandSplash, setShowBrandSplash] = useState(true);
  const hideBrandSplash = useCallback(() => setShowBrandSplash(false), []);
  const ready = status !== 'loading' && (fontsLoaded || fontError !== null);

  usePushNotifications(status === 'signedIn' && isCandidate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  const signedIn = status === 'signedIn';
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const colors = Colors[scheme];
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={signedIn}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="jobs/[id]/index" />
            <Stack.Screen name="edit-profile" />
          </Stack.Protected>
          <Stack.Protected guard={signedIn && isRecruiter}>
            <Stack.Screen name="jobs/new" />
            <Stack.Screen name="jobs/[id]/edit" />
          </Stack.Protected>
          <Stack.Protected guard={!signedIn && !hasSeenOnboarding}>
            <Stack.Screen name="onboarding" />
          </Stack.Protected>
          <Stack.Protected guard={!signedIn && hasSeenOnboarding}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
        <DialogHost />
        {showBrandSplash && <BrandSplash onFinish={hideBrandSplash} />}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
