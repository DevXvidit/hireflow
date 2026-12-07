import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, Icons, type IconName } from '@/components/ui/icon';
import type { UserRole } from '@/constants/jobs';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const OPTIONS: { role: UserRole; title: string; description: string; icon: IconName }[] = [
  { role: 'candidate', title: 'Candidate', description: "I'm looking for a job", icon: Icons.search },
  { role: 'recruiter', title: 'Recruiter', description: "I'm hiring people", icon: Icons.briefcase },
];

type RolePickerProps = {
  value: UserRole;
  onChange: (role: UserRole) => void;
  compact?: boolean;
};

export function RolePicker({ value, onChange, compact = false }: RolePickerProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, compact && styles.row]} accessibilityRole="radiogroup">
      {OPTIONS.map((option) => {
        const selected = option.role === value;
        return (
          <Pressable
            key={option.role}
            onPress={() => onChange(option.role)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            style={[
              styles.option,
              compact && styles.optionCompact,
              {
                borderColor: selected ? theme.primary : theme.border,
                backgroundColor: selected ? theme.primarySoft : theme.surface,
              },
            ]}>
            <Icon name={option.icon} size={compact ? 20 : 28} color={selected ? 'primary' : 'textSecondary'} />
            <View style={styles.text}>
              <AppText variant="bodyStrong">{option.title}</AppText>
              {!compact && (
                <AppText variant="caption" color="textSecondary">
                  {option.description}
                </AppText>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.md },
  row: { flexDirection: 'row' },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderWidth: 1.5,
    borderRadius: Radius.lg,
  },
  optionCompact: { flex: 1, padding: Spacing.md, gap: Spacing.sm },
  text: { flex: 1, gap: 2 },
});
