import { useMutation } from '@tanstack/react-query';

import { removeAvatar, updateProfile, uploadAvatar } from './api';

export function useUpdateProfile() {
  return useMutation({ mutationFn: updateProfile });
}

export function useUploadAvatar() {
  return useMutation({ mutationFn: uploadAvatar });
}

export function useRemoveAvatar() {
  return useMutation({ mutationFn: removeAvatar });
}
