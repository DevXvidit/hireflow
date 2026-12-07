import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import type { UserRole } from '../constants';
import { verifyToken } from '../modules/auth/auth.service';
import { ApiError } from '../utils/api-error';

declare global {
  namespace Express {
    interface Request {
      auth?: { userId: string; role: UserRole };
    }
  }
}

export const requireAuth: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return next(ApiError.unauthorized('Missing token'));
  }
  try {
    const payload = verifyToken(header.slice('Bearer '.length));
    req.auth = { userId: payload.sub, role: payload.role };
    next();
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      return next(new ApiError(401, 'TOKEN_EXPIRED', 'Session expired, please log in again'));
    }
    next(err instanceof ApiError ? err : ApiError.unauthorized('Invalid token'));
  }
};

export function requireRole(...roles: UserRole[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return next(ApiError.forbidden(`Only ${roles.join(' or ')} accounts can do this`));
    }
    next();
  };
}

export function getAuth(req: { auth?: { userId: string; role: UserRole } }) {
  if (!req.auth) throw ApiError.unauthorized();
  return req.auth;
}
