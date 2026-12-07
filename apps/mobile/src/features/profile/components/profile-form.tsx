import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { FormInput } from '@/components/ui/form-input';
import { Input } from '@/components/ui/input';
import { Spacing } from '@/constants/theme';
import { applyApiErrors } from '@/lib/form-errors';

import { profileSchema, type ProfileFormValues } from '../schemas';

type ProfileFormProps = {
  defaultValues: ProfileFormValues;
  email: string;
  onSubmit: (values: ProfileFormValues) => Promise<unknown>;
};

export function ProfileForm({ defaultValues, email, onSubmit }: ProfileFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      setFormError(applyApiErrors(error, setError, ['name']));
    }
  });

  return (
    <View style={styles.form}>
      <FormError message={formError} />
      <FormInput
        control={control}
        name="name"
        label="Full name"
        placeholder="Your name"
        autoComplete="name"
        textContentType="name"
        returnKeyType="done"
        onSubmitEditing={() => void submit()}
      />
      <Input label="Email" value={email} editable={false} hint="Email can't be changed." />
      <Button
        title="Save changes"
        onPress={() => void submit()}
        loading={formState.isSubmitting}
        disabled={!formState.isDirty}
        fullWidth
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.lg },
});
