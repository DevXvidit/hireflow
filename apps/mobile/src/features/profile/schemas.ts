import { z } from 'zod';

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50, 'Name must be 50 characters or less'),
});
export type ProfileFormValues = z.infer<typeof profileSchema>;

export type UpdateProfileInput = { name?: string };

export type PickedImage = { uri: string; mimeType?: string; fileName?: string | null };
