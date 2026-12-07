import { Router } from 'express';
import { requireAuth } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { paginationQuerySchema } from '../../utils/pagination';
import * as controller from './bookmarks.controller';
import { bookmarkParamsSchema } from './bookmarks.schemas';

export const bookmarksRouter = Router();

bookmarksRouter.use(requireAuth);

bookmarksRouter.get('/', validate({ query: paginationQuerySchema }), controller.list);
bookmarksRouter.get('/ids', controller.ids);
bookmarksRouter.put('/:jobId', validate({ params: bookmarkParamsSchema }), controller.save);
bookmarksRouter.delete('/:jobId', validate({ params: bookmarkParamsSchema }), controller.remove);
