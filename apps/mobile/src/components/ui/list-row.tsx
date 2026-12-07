import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, Icons, type IconName } from '@/components/ui/icon';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ListRowProps = {
  icon: IconName;
  title: string;
  onPress: () => void;
  destructive?: boolean;
};

export function ListRow({ icon, title, onPress, destructive = false }: ListRowProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: theme.surfaceMuted }]}>
      <View style={[styles.icon, { backgroundColor: destructive ? theme.dangerSoft : theme.primarySoft }]}>
        <Icon name={icon} size={20} color={destructive ? 'danger' : 'primary'} />
      </View>
      <AppText variant="bodyStrong" color={destructive ? 'danger' : 'text'} style={styles.title}>
        {title}
      </AppText>
      {!destructive && <Icon name={Icons.chevronRight} size={20} color="textSecondary" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    minHeight: 60,
  },
  icon: { width: 36, height: 36, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1 },
});
