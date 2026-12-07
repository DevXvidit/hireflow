export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};
export type ApiSuccess<T> = { data: T; meta?: PaginationMeta };
export type ApiErrorBody = { error: { code: string; message: string; details?: unknown } };
export type Paginated<T> = { items: T[]; meta: PaginationMeta };
