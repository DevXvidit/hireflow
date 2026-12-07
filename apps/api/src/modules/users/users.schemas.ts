import { z } from 'zod';

export const updateMeSchema = z
  .object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50).optional(),
  })
  .refine((input) => Object.keys(input).length > 0, 'Send at least one field to update');
export type UpdateMeInput = z.infer<typeof updateMeSchema>;

export const pushTokenSchema = z.object({
  token: z.string().regex(/^Expo(nent)?PushToken\[[^\]]+\]$/, 'Invalid Expo push token'),
});
export type PushTokenInput = z.infer<typeof pushTokenSchema>;
