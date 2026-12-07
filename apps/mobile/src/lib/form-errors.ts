import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';

import { AppError } from '@/lib/api-client';

export function applyApiErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): string | null {
  if (!(error instanceof AppError)) return 'Something went wrong. Please try again.';

  if (error.code === 'VALIDATION_ERROR') {
    const fieldErrors = (error.details as { fieldErrors?: Record<string, string[]> } | undefined)?.fieldErrors;
    let attached = false;
    for (const field of fields) {
      const message = fieldErrors?.[field]?.[0];
      if (message) {
        setError(field, { message });
        attached = true;
      }
    }
    if (attached) return null;
  }

  if (error.code === 'CONFLICT' && fields.includes('email' as Path<T>)) {
    setError('email' as Path<T>, { message: error.message });
    return null;
  }

  return error.message;
}
