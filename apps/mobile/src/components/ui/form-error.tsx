import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, Icons } from '@/components/ui/icon';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function FormError({ message }: { message?: string | null }) {
  const theme = useTheme();
  if (!message) return null;

  return (
    <View style={[styles.banner, { backgroundColor: theme.dangerSoft }]} accessibilityRole="alert">
      <Icon name={Icons.warning} size={18} color="danger" />
      <AppText variant="caption" color="danger" style={styles.text}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  text: { flex: 1 },
});
