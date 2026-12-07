import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Input, type InputProps } from '@/components/ui/input';

type FormInputProps<TValues extends FieldValues, TOutput> = Omit<InputProps, 'value' | 'onChangeText' | 'error'> & {
  control: Control<TValues, unknown, TOutput>;
  name: Path<TValues>;
};

export function FormInput<TValues extends FieldValues, TOutput>({
  control,
  name,
  onBlur,
  ...inputProps
}: FormInputProps<TValues, TOutput>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Input
          {...inputProps}
          value={field.value}
          onChangeText={field.onChange}
          onBlur={(event) => {
            field.onBlur();
            onBlur?.(event);
          }}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}
