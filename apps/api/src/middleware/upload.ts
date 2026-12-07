import multer from 'multer';

export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;

export const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: AVATAR_MAX_BYTES, files: 1 },
}).single('avatar');
