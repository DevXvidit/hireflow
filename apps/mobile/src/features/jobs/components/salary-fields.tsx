import { useWatch, type Control } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { FormChips } from '@/components/ui/form-chips';
import { FormInput } from '@/components/ui/form-input';
import { Spacing } from '@/constants/theme';
import { formatSalary } from '@/lib/format';

import type { JobFormOutput, JobFormValues } from '../schemas';

const CURRENCY_OPTIONS = [
  { value: 'INR', label: '₹ INR' },
  { value: 'USD', label: '$ USD' },
];

const WHOLE_NUMBER = /^\d+$/;

export function SalaryFields({ control }: { control: Control<JobFormValues, unknown, JobFormOutput> }) {
  const [currency, min, max] = useWatch({ control, name: ['currency', 'salaryMin', 'salaryMax'] });
  const preview =
    WHOLE_NUMBER.test(min) && WHOLE_NUMBER.test(max)
      ? formatSalary({ min: Number(min), max: Number(max), currency })
      : null;

  return (
    <View style={styles.container}>
      <FormChips control={control} name="currency" label="Yearly salary" options={CURRENCY_OPTIONS} />
      <View style={styles.row}>
        <View style={styles.half}>
          <FormInput control={control} name="salaryMin" placeholder="Min, e.g. 1200000" keyboardType="number-pad" />
        </View>
        <View style={styles.half}>
          <FormInput control={control} name="salaryMax" placeholder="Max, e.g. 2000000" keyboardType="number-pad" />
        </View>
      </View>
      {preview && (
        <AppText variant="caption" color="textSecondary">
          Shown as {preview}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm },
  row: { flexDirection: 'row', gap: Spacing.md },
  half: { flex: 1 },
});
