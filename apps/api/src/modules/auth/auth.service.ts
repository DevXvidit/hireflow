import bcrypt from 'bcrypt';
import { OAuth2Client, type TokenPayload as GooglePayload } from 'google-auth-library';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';
import type { UserRole } from '../../constants';
import { ApiError } from '../../utils/api-error';
import { User, type UserDocument } from '../users/user.model';
import type { GoogleLoginInput, LoginInput, RegisterInput } from './auth.schemas';

const SALT_ROUNDS = 10;
const googleClient = new OAuth2Client();

export type TokenPayload = { sub: string; role: UserRole };
export type AuthResult = { user: UserDocument; token: string };

export function signToken(user: UserDocument): string {
  const payload: TokenPayload = { sub: user.id, role: user.role };
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  });
}

export function verifyToken(token: string): TokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET);
  if (typeof decoded === 'string' || typeof decoded.sub !== 'string') {
    throw ApiError.unauthorized('Invalid token');
  }
  return { sub: decoded.sub, role: decoded.role as UserRole };
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const exists = await User.exists({ email: input.email });
  if (exists) throw ApiError.conflict('An account with this email already exists');

  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);
  const user = await User.create({
    name: input.name,
    email: input.email,
    role: input.role,
    passwordHash,
  });
  return { user, token: signToken(user) };
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const user = await User.findOne({ email: input.email }).select('+passwordHash');
  if (user && !user.passwordHash) {
    throw ApiError.unauthorized('This account uses Google sign-in. Tap "Continue with Google".');
  }
  const valid = user?.passwordHash && (await bcrypt.compare(input.password, user.passwordHash));
  if (!user || !valid) throw ApiError.unauthorized('Incorrect email or password');

  return { user, token: signToken(user) };
}

async function verifyGoogleToken(idToken: string, audience: string): Promise<GooglePayload & { email: string }> {
  let payload: GooglePayload | undefined;
  try {
    const ticket = await googleClient.verifyIdToken({ idToken, audience });
    payload = ticket.getPayload();
  } catch {
    throw ApiError.unauthorized('Google sign-in failed. Please try again.');
  }
  if (!payload?.email || !payload.email_verified) {
    throw ApiError.unauthorized('Your Google account email is not verified');
  }
  return { ...payload, email: payload.email };
}

function nameFromGoogle(profile: GooglePayload & { email: string }): string {
  const name = profile.name?.trim().slice(0, 50) ?? '';
  return name.length >= 2 ? name : profile.email.split('@')[0].slice(0, 50);
}

export async function googleLogin(input: GoogleLoginInput): Promise<AuthResult> {
  if (!env.GOOGLE_WEB_CLIENT_ID) {
    throw new ApiError(503, 'GOOGLE_NOT_CONFIGURED', 'Google sign-in is not set up yet');
  }
  const profile = await verifyGoogleToken(input.idToken, env.GOOGLE_WEB_CLIENT_ID);
  const email = profile.email.toLowerCase();

  const linked = await User.findOne({ googleId: profile.sub });
  if (linked) return { user: linked, token: signToken(linked) };

  const existing = await User.findOne({ email });
  if (existing) {
    existing.googleId = profile.sub;
    await existing.save();
    return { user: existing, token: signToken(existing) };
  }

  const user = await User.create({
    name: nameFromGoogle(profile),
    email,
    role: input.role,
    googleId: profile.sub,
    avatarUrl: profile.picture ?? null,
  });
  return { user, token: signToken(user) };
}

export async function getUserById(id: string): Promise<UserDocument> {
  const user = await User.findById(id);
  if (!user) throw ApiError.unauthorized('Account no longer exists');
  return user;
}
