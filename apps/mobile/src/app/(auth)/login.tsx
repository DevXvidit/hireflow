import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/ui/logo';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { applyApiErrors } from '@/lib/form-errors';
import { GoogleButton } from '@/features/auth/components/google-button';
import { useLogin } from '@/features/auth/hooks';
import { loginSchema } from '@/features/auth/schemas';
import { useAuthStore } from '@/features/auth/store';

export default function LoginScreen() {
  const login = useLogin();
  const selectedRole = useAuthStore((s) => s.selectedRole);
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const submit = handleSubmit((values) => {
    setFormError(null);
    login.mutate(values, {
      onError: (error) => setFormError(applyApiErrors(error, setError, ['email', 'password'])),
    });
  });
  const onSubmit = () => void submit();

  return (
    <Screen>
      <Logo size={30} />
      <View style={styles.heading}>
        <AppText variant="display">Welcome back</AppText>
        <AppText color="textSecondary">Log in to continue.</AppText>
      </View>
      <FormError message={formError} />

      <View style={styles.fields}>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <Input
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <Input
              label="Password"
              placeholder="Your password"
              secureTextEntry
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={onSubmit}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.password?.message}
            />
          )}
        />
      </View>

      <Button title="Log in" onPress={onSubmit} loading={login.isPending} fullWidth />
      <GoogleButton role={selectedRole} onError={setFormError} />

      <View style={styles.footer}>
        <AppText color="textSecondary">Don&apos;t have an account?</AppText>
        <Link href="/register" replace>
          <AppText variant="bodyStrong" color="primary">
            Sign up
          </AppText>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: Spacing.xs, marginTop: Spacing.lg },
  fields: { gap: Spacing.lg },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.xs },
});
