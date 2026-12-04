import type { ErrorRequestHandler, RequestHandler } from 'express';
import mongoose from 'mongoose';
import type { ApiErrorBody } from '../types/api';
import { env } from '../config/env';
import { ApiError } from '../utils/api-error';

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let apiError: ApiError;

  if (err instanceof ApiError) {
    apiError = err;
  } else if (err instanceof mongoose.Error.ValidationError) {
    apiError = new ApiError(400, 'VALIDATION_ERROR', err.message);
  } else if (err instanceof mongoose.Error.CastError) {
    apiError = ApiError.badRequest(`Invalid ${err.path}`);
  } else {
    console.error(err);
    apiError = new ApiError(500, 'INTERNAL_ERROR', 'Something went wrong');
  }

  const body: ApiErrorBody = {
    error: {
      code: apiError.code,
      message: apiError.message,
      ...(apiError.details !== undefined && { details: apiError.details }),
      ...(env.NODE_ENV === 'development' && apiError.status === 500 && { details: String(err) }),
    },
  };
  res.status(apiError.status).json(body);
};
