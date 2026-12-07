import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type FeedCountProps = {
  total: number;
  hasFilters: boolean;
  updating: boolean;
  onClear: () => void;
};

export function FeedCount({ total, hasFilters, updating, onClear }: FeedCountProps) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <AppText variant="label" color="textSecondary" style={styles.count}>
        {total} {total === 1 ? 'opening' : 'openings'}
        {hasFilters ? ' found' : ''}
      </AppText>
      {updating && <ActivityIndicator size="small" color={theme.textSecondary} />}
      {hasFilters && <Button title="Clear" variant="ghost" onPress={onClear} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
  },
  count: { flex: 1 },
});
