import { z } from 'zod';
import { objectIdSchema } from '../../utils/object-id';

export const bookmarkParamsSchema = z.object({ jobId: objectIdSchema });
export type BookmarkParams = z.infer<typeof bookmarkParamsSchema>;
