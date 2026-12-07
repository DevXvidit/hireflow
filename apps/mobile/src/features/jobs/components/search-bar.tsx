import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, Icons } from '@/components/ui/icon';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const HEIGHT = 52;

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onOpenFilters: () => void;
  activeFilters: number;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChangeText,
  onOpenFilters,
  activeFilters,
  placeholder = 'Search jobs, companies, cities',
}: SearchBarProps) {
  const theme = useTheme();
  const filtersOn = activeFilters > 0;

  return (
    <View style={styles.row}>
      <View style={[styles.field, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.iconBox}>
          <Icon name={Icons.search} size={20} color="textSecondary" />
        </View>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          numberOfLines={1}
          style={[styles.input, { color: theme.text }]}
          accessibilityLabel="Search jobs"
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={8}
            style={styles.iconBox}
            accessibilityRole="button"
            accessibilityLabel="Clear search">
            <Icon name={Icons.close} size={18} color="textSecondary" />
          </Pressable>
        )}
      </View>

      <Pressable
        onPress={onOpenFilters}
        accessibilityRole="button"
        accessibilityLabel={filtersOn ? `Filters, ${activeFilters} on` : 'Filters'}
        style={({ pressed }) => [
          styles.filterButton,
          {
            backgroundColor: filtersOn ? theme.accent : theme.surface,
            borderColor: filtersOn ? theme.accent : theme.border,
          },
          pressed && styles.pressed,
        ]}>
        <Icon name={Icons.filter} size={22} color={filtersOn ? 'onAccent' : 'text'} />
        {filtersOn && (
          <View style={[styles.badge, { backgroundColor: theme.text, borderColor: theme.accent }]}>
            <AppText variant="small" color="background">
              {activeFilters}
            </AppText>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: HEIGHT,
    paddingHorizontal: Spacing.md,
    gap: Spacing.xs,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.full,
  },
  iconBox: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  input: {
    flex: 1,
    height: HEIGHT,
    paddingVertical: 0,
    fontFamily: Typography.body.fontFamily,
    fontSize: Typography.body.fontSize,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  filterButton: {
    width: HEIGHT,
    height: HEIGHT,
    borderRadius: Radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { transform: [{ scale: 0.96 }] },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    borderRadius: Radius.full,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
