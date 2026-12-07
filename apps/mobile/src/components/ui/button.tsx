import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline' | 'accent';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  title: string;
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
};

const textColor: Record<Variant, ThemeColor> = {
  primary: 'onPrimary',
  secondary: 'text',
  ghost: 'primary',
  danger: 'textInverse',
  outline: 'text',
  accent: 'onAccent',
};

export function Button({
  title,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  icon,
  disabled,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const background = {
    primary: [theme.primary, theme.primaryPressed],
    secondary: [theme.surfaceMuted, theme.border],
    ghost: ['transparent', theme.primarySoft],
    danger: [theme.danger, theme.danger],
    outline: [theme.surface, theme.surfaceMuted],
    accent: [theme.accent, theme.accent],
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: pressed ? background[1] : background[0] },
        variant === 'outline' && { borderWidth: 1, borderColor: theme.border },
        pressed && styles.pressed,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={theme[textColor[variant]]} />
      ) : (
        <View style={styles.content}>
          {icon}
          <AppText variant="bodyStrong" color={textColor[variant]}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { transform: [{ scale: 0.98 }] },
  content: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  fullWidth: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
});
