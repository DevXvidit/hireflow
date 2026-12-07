import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { FormChips } from '@/components/ui/form-chips';
import { FormError } from '@/components/ui/form-error';
import { FormInput } from '@/components/ui/form-input';
import { Spacing } from '@/constants/theme';
import { applyApiErrors } from '@/lib/form-errors';
import type { JobInput } from '@/types/job';

import { useJobMeta } from '../hooks';
import { jobFormSchema, toJobInput, type JobFormOutput, type JobFormValues } from '../schemas';
import { SalaryFields } from './salary-fields';

const SERVER_FIELDS = ['title', 'company', 'location', 'type', 'category', 'applyTo', 'description'] as const;

type JobFormProps = {
  defaultValues: JobFormValues;
  submitLabel: string;
  onSubmit: (input: JobInput) => Promise<unknown>;
};

export function JobForm({ defaultValues, submitLabel, onSubmit }: JobFormProps) {
  const meta = useJobMeta();
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, setError, formState } = useForm<JobFormValues, unknown, JobFormOutput>({
    resolver: zodResolver(jobFormSchema),
    defaultValues,
  });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await onSubmit(toJobInput(values));
    } catch (error) {
      setFormError(applyApiErrors(error, setError, SERVER_FIELDS));
    }
  });

  return (
    <View style={styles.form}>
      <FormError message={formError} />
      <FormInput control={control} name="title" label="Job title" placeholder="e.g. Senior React Native Developer" />
      <FormInput control={control} name="company" label="Company" placeholder="e.g. Zentrix Labs" />
      <FormInput control={control} name="location" label="Location" placeholder="e.g. Bengaluru or Remote" />
      <FormChips control={control} name="type" label="Job type" options={meta.data?.jobTypes ?? []} />
      <FormChips control={control} name="category" label="Category" options={meta.data?.categories ?? []} />
      <SalaryFields control={control} />
      <FormInput
        control={control}
        name="applyTo"
        label="Where to apply"
        placeholder="jobs@company.com or https://…"
        hint="Candidates will email this address or open this link."
        autoCapitalize="none"
        autoCorrect={false}
      />
      <FormInput
        control={control}
        name="description"
        label="Description"
        placeholder="What the role involves and who you are looking for"
        multiline
        style={styles.description}
      />
      <Button title={submitLabel} onPress={() => void submit()} loading={formState.isSubmitting} fullWidth />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.lg },
  description: { minHeight: 160, textAlignVertical: 'top' },
});
