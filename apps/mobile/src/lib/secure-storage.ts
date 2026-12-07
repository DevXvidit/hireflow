import * as SecureStore from 'expo-secure-store';

const Keys = {
  token: 'auth.token',
  user: 'auth.user',
  onboardingDone: 'onboarding.done',
} as const;

export const secureStorage = {
  getToken: () => SecureStore.getItemAsync(Keys.token),
  setToken: (token: string) => SecureStore.setItemAsync(Keys.token, token),

  async getJSON<T>(key: keyof typeof Keys): Promise<T | null> {
    const raw = await SecureStore.getItemAsync(Keys[key]);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },
  setJSON: (key: keyof typeof Keys, value: unknown) =>
    SecureStore.setItemAsync(Keys[key], JSON.stringify(value)),

  async clearSession() {
    await Promise.all([SecureStore.deleteItemAsync(Keys.token), SecureStore.deleteItemAsync(Keys.user)]);
  },
};
