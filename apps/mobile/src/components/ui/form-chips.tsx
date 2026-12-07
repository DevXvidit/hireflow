import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Chip } from '@/components/ui/chip';
import { Spacing } from '@/constants/theme';

type FormChipsProps<TValues extends FieldValues, TOutput> = {
  control: Control<TValues, unknown, TOutput>;
  name: Path<TValues>;
  label: string;
  options: { value: string; label: string }[];
};

export function FormChips<TValues extends FieldValues, TOutput>({
  control,
  name,
  label,
  options,
}: FormChipsProps<TValues, TOutput>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View style={styles.container}>
          <AppText variant="label">{label}</AppText>
          <View style={styles.row} accessibilityRole="radiogroup">
            {options.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={field.value === option.value}
                onPress={() => field.onChange(option.value)}
              />
            ))}
          </View>
          {fieldState.error && (
            <AppText variant="caption" color="danger">
              {fieldState.error.message}
            </AppText>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.xs },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
});
