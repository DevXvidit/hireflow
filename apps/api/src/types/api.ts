/** Standard API envelopes, see docs/standards.md §5. Keep in sync with apps/mobile/src/types/api.ts */
export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};
export type ApiSuccess<T> = { data: T; meta?: PaginationMeta };
export type ApiErrorBody = { error: { code: string; message: string; details?: unknown } };
