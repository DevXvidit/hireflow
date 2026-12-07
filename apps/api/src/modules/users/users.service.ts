import { ApiError } from '../../utils/api-error';
import { User, type UserDocument } from './user.model';
import type { UpdateMeInput } from './users.schemas';

export async function updateUser(userId: string, input: UpdateMeInput & { avatarUrl?: string | null }): Promise<UserDocument> {
  const user = await User.findByIdAndUpdate(userId, input, { returnDocument: 'after', runValidators: true });
  if (!user) throw ApiError.unauthorized('Account no longer exists');
  return user;
}

export async function addPushToken(userId: string, token: string): Promise<void> {
  await User.updateMany({ _id: { $ne: userId }, pushTokens: token }, { $pull: { pushTokens: token } });
  const result = await User.updateOne({ _id: userId }, { $addToSet: { pushTokens: token } });
  if (result.matchedCount === 0) throw ApiError.unauthorized('Account no longer exists');
}

export async function removePushToken(userId: string, token: string): Promise<void> {
  await User.updateOne({ _id: userId }, { $pull: { pushTokens: token } });
}
