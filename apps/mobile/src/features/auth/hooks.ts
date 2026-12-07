import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import type { UserRole } from '@/constants/jobs';
import { queryClient } from '@/lib/query-client';

import * as authApi from './api';
import { getGoogleIdToken, signOutOfGoogle } from './google';
import { useAuthStore } from './store';

export const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
};

export function useLogin() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ token, user }) => signIn(token, user),
  });
}

export function useRegister() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: ({ token, user }) => signIn(token, user),
  });
}

export function useGoogleLogin() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({
    mutationFn: async (role: UserRole) => {
      const idToken = await getGoogleIdToken();
      return idToken ? authApi.googleLogin({ idToken, role }) : null;
    },
    onSuccess: async (result) => {
      if (result) await signIn(result.token, result.user);
    },
  });
}

export function useLogout() {
  const signOut = useAuthStore((s) => s.signOut);
  return async () => {
    await signOutOfGoogle();
    await signOut();
    queryClient.clear();
  };
}

export function useRefreshMe() {
  const status = useAuthStore((s) => s.status);
  const setUser = useAuthStore((s) => s.setUser);

  const query = useQuery({
    queryKey: authKeys.me(),
    queryFn: authApi.getMe,
    enabled: status === 'signedIn',
  });

  useEffect(() => {
    if (query.data) void setUser(query.data);
  }, [query.data, setUser]);

  return query;
}
