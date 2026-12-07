import { create } from 'zustand';

import type { UserRole } from '@/constants/jobs';
import { secureStorage } from '@/lib/secure-storage';
import type { User } from '@/types/user';

type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

type AuthState = {
  status: AuthStatus;
  token: string | null;
  user: User | null;
  hasSeenOnboarding: boolean;
  selectedRole: UserRole;

  hydrate: () => Promise<void>;
  signIn: (token: string, user: User) => Promise<void>;
  setUser: (user: User) => Promise<void>;
  signOut: () => Promise<void>;
  completeOnboarding: (role: UserRole) => Promise<void>;
  setSelectedRole: (role: UserRole) => void;
};

export const useAuthStore = create<AuthState>()((set) => ({
  status: 'loading',
  token: null,
  user: null,
  hasSeenOnboarding: false,
  selectedRole: 'candidate',

  hydrate: async () => {
    try {
      const [token, user, onboarding] = await Promise.all([
        secureStorage.getToken(),
        secureStorage.getJSON<User>('user'),
        secureStorage.getJSON<{ role: UserRole }>('onboardingDone'),
      ]);
      set({
        token,
        user,
        hasSeenOnboarding: onboarding !== null,
        selectedRole: onboarding?.role ?? 'candidate',
        status: token ? 'signedIn' : 'signedOut',
      });
    } catch {
      set({ status: 'signedOut' });
    }
  },

  signIn: async (token, user) => {
    await Promise.all([secureStorage.setToken(token), secureStorage.setJSON('user', user)]);
    set({ token, user, status: 'signedIn' });
  },

  setUser: async (user) => {
    await secureStorage.setJSON('user', user);
    set({ user });
  },

  signOut: async () => {
    await secureStorage.clearSession();
    set({ token: null, user: null, status: 'signedOut' });
  },

  completeOnboarding: async (role) => {
    await secureStorage.setJSON('onboardingDone', { role });
    set({ hasSeenOnboarding: true, selectedRole: role });
  },

  setSelectedRole: (role) => set({ selectedRole: role }),
}));
