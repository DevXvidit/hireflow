const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  console.warn('EXPO_PUBLIC_API_URL is not set. Copy apps/mobile/.env.example to apps/mobile/.env');
}

export const Config = {
  apiUrl: apiUrl ?? 'http://localhost:4000/api/v1',
  googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || null,
} as const;
