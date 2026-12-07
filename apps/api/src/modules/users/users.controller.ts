import type { Request, Response } from 'express';
import { getAuth } from '../../middleware/auth';
import { ApiError } from '../../utils/api-error';
import * as avatarService from './avatar.service';
import type { PushTokenInput, UpdateMeInput } from './users.schemas';
import * as usersService from './users.service';

export async function updateMe(req: Request, res: Response) {
  const user = await usersService.updateUser(getAuth(req).userId, req.body as UpdateMeInput);
  res.json({ data: { user } });
}

export async function uploadAvatar(req: Request, res: Response) {
  if (!req.file) throw ApiError.badRequest('Attach a photo in the "avatar" field');
  const user = await avatarService.setAvatar(getAuth(req).userId, req.file.buffer);
  res.json({ data: { user } });
}

export async function deleteAvatar(req: Request, res: Response) {
  const user = await avatarService.removeAvatar(getAuth(req).userId);
  res.json({ data: { user } });
}

export async function addPushToken(req: Request, res: Response) {
  const { token } = req.body as PushTokenInput;
  await usersService.addPushToken(getAuth(req).userId, token);
  res.json({ data: { token, registered: true } });
}

export async function removePushToken(req: Request, res: Response) {
  const { token } = req.body as PushTokenInput;
  await usersService.removePushToken(getAuth(req).userId, token);
  res.json({ data: { token, registered: false } });
}
