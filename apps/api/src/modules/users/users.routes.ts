import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { env } from '../../config/env';
import { requireAuth } from '../../middleware/auth';
import { avatarUpload } from '../../middleware/upload';
import { validate } from '../../middleware/validate';
import { ApiError } from '../../utils/api-error';
import * as controller from './users.controller';
import { pushTokenSchema, updateMeSchema } from './users.schemas';

const avatarLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: env.NODE_ENV === 'test' ? 1000 : 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, _res, next) =>
    next(new ApiError(429, 'TOO_MANY_REQUESTS', 'Too many photo changes. Please try again later.')),
});

export const usersRouter = Router();

usersRouter.use(requireAuth);

usersRouter.patch('/me', validate({ body: updateMeSchema }), controller.updateMe);
usersRouter.put('/me/avatar', avatarLimiter, avatarUpload, controller.uploadAvatar);
usersRouter.delete('/me/avatar', controller.deleteAvatar);
usersRouter.put('/me/push-token', validate({ body: pushTokenSchema }), controller.addPushToken);
usersRouter.delete('/me/push-token', validate({ body: pushTokenSchema }), controller.removePushToken);
