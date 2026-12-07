import type { Request, Response } from 'express';
import { getAuth } from '../../middleware/auth';
import type { GoogleLoginInput, LoginInput, RegisterInput } from './auth.schemas';
import * as authService from './auth.service';

export async function register(req: Request, res: Response) {
  const { user, token } = await authService.register(req.body as RegisterInput);
  res.status(201).json({ data: { user, token } });
}

export async function login(req: Request, res: Response) {
  const { user, token } = await authService.login(req.body as LoginInput);
  res.json({ data: { user, token } });
}

export async function google(req: Request, res: Response) {
  const { user, token } = await authService.googleLogin(req.body as GoogleLoginInput);
  res.json({ data: { user, token } });
}

export async function me(req: Request, res: Response) {
  const user = await authService.getUserById(getAuth(req).userId);
  res.json({ data: { user } });
}
