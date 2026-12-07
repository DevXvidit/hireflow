import type { UploadApiResponse } from 'cloudinary';
import { getCloudinary, isStorageConfigured } from '../../config/cloudinary';
import { ApiError } from '../../utils/api-error';
import { detectImageType } from '../../utils/image-type';
import type { UserDocument } from './user.model';
import { updateUser } from './users.service';

function avatarPublicId(userId: string): string {
  return `avatars/${userId}`;
}

function uploadImage(image: Buffer, publicId: string): Promise<UploadApiResponse> {
  const cloudinary = getCloudinary();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        overwrite: true,
        invalidate: true,
        resource_type: 'image',
        transformation: [{ width: 512, height: 512, crop: 'limit' }],
      },
      (error, result) => {
        if (error || !result) reject(error ?? new Error('Empty upload response'));
        else resolve(result);
      },
    );
    stream.end(image);
  });
}

export async function setAvatar(userId: string, image: Buffer): Promise<UserDocument> {
  if (!detectImageType(image)) throw ApiError.badRequest('Use a JPG, PNG or WebP photo');

  const result = await uploadImage(image, avatarPublicId(userId));
  return updateUser(userId, { avatarUrl: result.secure_url });
}

export async function removeAvatar(userId: string): Promise<UserDocument> {
  const user = await updateUser(userId, { avatarUrl: null });
  if (isStorageConfigured()) {
    try {
      await getCloudinary().uploader.destroy(avatarPublicId(userId), { invalidate: true });
    } catch (err) {
      console.error('Failed to delete avatar from Cloudinary', err);
    }
  }
  return user;
}
