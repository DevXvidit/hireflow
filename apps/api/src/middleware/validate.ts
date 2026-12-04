import type { RequestHandler } from 'express';
import { z, type ZodType } from 'zod';
import { ApiError } from '../utils/api-error';

type Schemas = { body?: ZodType; query?: ZodType; params?: ZodType };

/**
 * Validates request parts with zod. Parsed values are stored on res.locals
 * (body also replaces req.body) because Express 5 makes req.query read-only.
 */
export function validate(schemas: Schemas): RequestHandler {
  return (req, res, next) => {
    for (const key of ['body', 'query', 'params'] as const) {
      const schema = schemas[key];
      if (!schema) continue;
      const result = schema.safeParse(req[key]);
      if (!result.success) {
        return next(
          new ApiError(400, 'VALIDATION_ERROR', `Invalid request ${key}`, z.flattenError(result.error)),
        );
      }
      res.locals[key] = result.data;
      if (key === 'body') req.body = result.data;
    }
    next();
  };
}
