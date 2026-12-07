import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/ui/logo';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { GoogleButton } from '@/features/auth/components/google-button';
import { RolePicker } from '@/features/auth/components/role-picker';
import { applyApiErrors } from '@/lib/form-errors';
import { useRegister } from '@/features/auth/hooks';
import { registerSchema } from '@/features/auth/schemas';
import { useAuthStore } from '@/features/auth/store';

export default function RegisterScreen() {
  const register = useRegister();
  const selectedRole = useAuthStore((s) => s.selectedRole);
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', role: selectedRole },
  });
  const role = useWatch({ control, name: 'role' });

  const submit = handleSubmit((values) => {
    setFormError(null);
    register.mutate(values, {
      onError: (error) =>
        setFormError(applyApiErrors(error, setError, ['name', 'email', 'password', 'role'])),
    });
  });
  const onSubmit = () => void submit();

  return (
    <Screen>
      <Logo size={30} />
      <View style={styles.heading}>
        <AppText variant="display">Create account</AppText>
        <AppText color="textSecondary">It takes less than a minute.</AppText>
      </View>
      <FormError message={formError} />

      <View style={styles.fields}>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <View style={styles.roleField}>
              <AppText variant="label">I am a</AppText>
              <RolePicker value={field.value} onChange={field.onChange} compact />
            </View>
          )}
        />
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <Input
              label="Full name"
              placeholder="Your name"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={formState.errors.name?.message}
            />
          )}
        />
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
              placeholder="At least 8 characters"
              secureTextEntry
              autoComplete="new-password"
              textContentType="newPassword"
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

      <Button title="Create account" onPress={onSubmit} loading={register.isPending} fullWidth />
      <GoogleButton role={role} onError={setFormError} />

      <View style={styles.footer}>
        <AppText color="textSecondary">Already have an account?</AppText>
        <Link href="/login" replace>
          <AppText variant="bodyStrong" color="primary">
            Log in
          </AppText>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: Spacing.xs, marginTop: Spacing.lg },
  fields: { gap: Spacing.lg },
  roleField: { gap: Spacing.xs },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.xs },
});
