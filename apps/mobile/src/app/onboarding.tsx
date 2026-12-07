import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { RolePicker } from '@/features/auth/components/role-picker';
import { useAuthStore } from '@/features/auth/store';
import { IntroSlides } from '@/features/onboarding/components/intro-slides';
import { useTheme } from '@/hooks/use-theme';

export default function OnboardingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<'slides' | 'role'>('slides');
  const selectedRole = useAuthStore((s) => s.selectedRole);
  const setSelectedRole = useAuthStore((s) => s.setSelectedRole);
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);

  if (step === 'slides') {
    return (
      <View
        style={[
          styles.root,
          { backgroundColor: theme.background, paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.lg },
        ]}>
        <IntroSlides onDone={() => setStep('role')} />
      </View>
    );
  }

  return (
    <Screen>
      <Logo size={30} />
      <View style={styles.heading}>
        <AppText variant="display">How will you use HireFlow?</AppText>
        <AppText color="textSecondary">Pick the one that fits you. You can create an account as either.</AppText>
      </View>
      <RolePicker value={selectedRole} onChange={setSelectedRole} />
      <View style={styles.spacer} />
      <Button title="Continue" onPress={() => completeOnboarding(selectedRole)} fullWidth />
      <Button title="Back" variant="ghost" onPress={() => setStep('slides')} fullWidth />
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  spacer: { flex: 1 },
  heading: { gap: Spacing.sm, marginTop: Spacing.lg },
});
