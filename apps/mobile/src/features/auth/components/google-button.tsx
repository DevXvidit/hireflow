import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import type { UserRole } from '@/constants/jobs';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { toAppError } from '@/lib/api-client';

import { isGoogleSignInAvailable } from '../google';
import { useGoogleLogin } from '../hooks';

type GoogleButtonProps = {
  role: UserRole;
  onError: (message: string | null) => void;
};

export function GoogleButton({ role, onError }: GoogleButtonProps) {
  const theme = useTheme();
  const google = useGoogleLogin();

  if (!isGoogleSignInAvailable) return null;

  const signIn = () => {
    onError(null);
    google.mutate(role, { onError: (error) => onError(toAppError(error).message) });
  };

  return (
    <View style={styles.container}>
      <View style={styles.divider}>
        <View style={[styles.line, { backgroundColor: theme.border }]} />
        <AppText color="textSecondary">or</AppText>
        <View style={[styles.line, { backgroundColor: theme.border }]} />
      </View>
      <Button
        title="Continue with Google"
        variant="outline"
        onPress={signIn}
        loading={google.isPending}
        icon={<Image source={require('../../../../assets/images/google-g.png')} style={styles.logo} />}
        fullWidth
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.lg },
  divider: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  logo: { width: 20, height: 20 },
});
