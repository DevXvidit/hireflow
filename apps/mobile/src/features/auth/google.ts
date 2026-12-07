import { Config } from '@/constants/config';
import { AppError } from '@/lib/api-client';
import { isExpoGo } from '@/lib/runtime';

export const isGoogleSignInAvailable = !isExpoGo && Boolean(Config.googleWebClientId);

type GoogleSignInModule = typeof import('@react-native-google-signin/google-signin');

let modulePromise: Promise<GoogleSignInModule> | null = null;

function loadGoogleSignIn(): Promise<GoogleSignInModule> {
  modulePromise ??= import('@react-native-google-signin/google-signin').then((module) => {
    module.GoogleSignin.configure({ webClientId: Config.googleWebClientId ?? undefined });
    return module;
  });
  return modulePromise;
}

export async function getGoogleIdToken(): Promise<string | null> {
  const { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } = await loadGoogleSignIn();
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();
    if (!isSuccessResponse(response)) return null;
    if (!response.data.idToken) {
      throw new AppError('Google did not return a sign-in token. Please try again.', 'GOOGLE_NO_ID_TOKEN');
    }
    return response.data.idToken;
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (isErrorWithCode(error) && error.code === statusCodes.IN_PROGRESS) return null;
    if (isErrorWithCode(error) && error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      throw new AppError('Google Play services is not available on this device.', 'GOOGLE_PLAY_SERVICES');
    }
    console.warn('Google sign-in failed', error);
    throw new AppError('Google sign-in failed. Please try again.', 'GOOGLE_SIGN_IN_FAILED');
  }
}

export async function signOutOfGoogle(): Promise<void> {
  if (!isGoogleSignInAvailable) return;
  const { GoogleSignin } = await loadGoogleSignIn();
  await GoogleSignin.signOut().catch(() => null);
}
