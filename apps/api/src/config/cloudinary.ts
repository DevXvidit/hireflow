import { v2 as cloudinary } from 'cloudinary';
import { ApiError } from '../utils/api-error';
import { env } from './env';

let configured = false;

export function isStorageConfigured(): boolean {
  return Boolean(env.CLOUDINARY_URL);
}

export function getCloudinary() {
  if (!env.CLOUDINARY_URL) {
    throw new ApiError(503, 'STORAGE_NOT_CONFIGURED', 'Photo uploads are not set up yet');
  }

  if (!configured) {
    const url = new URL(env.CLOUDINARY_URL);
    cloudinary.config({
      cloud_name: url.hostname,
      api_key: decodeURIComponent(url.username),
      api_secret: decodeURIComponent(url.password),
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}
