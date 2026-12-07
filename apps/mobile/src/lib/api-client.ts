import { AxiosError, create } from 'axios';

import { Config } from '@/constants/config';
import type { ApiErrorBody } from '@/types/api';

export const apiClient = create({
  baseURL: Config.apiUrl,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
});

let authHandlers: { getToken: () => string | null; onUnauthorized: () => void } | null = null;

export function setAuthHandlers(handlers: typeof authHandlers) {
  authHandlers = handlers;
}

apiClient.interceptors.request.use((config) => {
  const token = authHandlers?.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status?: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const appError = toAppError(error);
    const sentToken = error instanceof AxiosError && Boolean(error.config?.headers?.Authorization);
    if (appError.status === 401 && sentToken) authHandlers?.onUnauthorized();
    return Promise.reject(appError);
  },
);

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (error instanceof AxiosError) {
    const body = error.response?.data as ApiErrorBody | undefined;
    if (body?.error) {
      return new AppError(body.error.message, body.error.code, error.response?.status, body.error.details);
    }
    if (!error.response) {
      return new AppError(
        "Can't reach the server. Check your internet connection and try again.",
        'NETWORK_ERROR',
      );
    }
    return new AppError('Unexpected server response.', 'HTTP_ERROR', error.response.status);
  }

  return new AppError('Something went wrong.', 'UNKNOWN_ERROR');
}
