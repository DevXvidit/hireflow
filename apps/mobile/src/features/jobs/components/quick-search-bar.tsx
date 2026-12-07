import { StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { SearchBar } from './search-bar';

const BAR_HEIGHT = 52 + Spacing.md * 2;

type QuickSearchBarProps = {
  progress: SharedValue<number>;
  search: string;
  onSearch: (text: string) => void;
  activeFilters: number;
  onOpenFilters: () => void;
};

export function QuickSearchBar({ progress, search, onSearch, activeFilters, onOpenFilters }: QuickSearchBarProps) {
  const theme = useTheme();

  const slide = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.value, [0, 1], [-BAR_HEIGHT - Spacing.sm, 0]) }],
  }));

  return (
    <View style={styles.clip} pointerEvents="box-none">
      <Animated.View style={[styles.bar, { backgroundColor: theme.hero }, slide]}>
        <SearchBar value={search} onChangeText={onSearch} activeFilters={activeFilters} onOpenFilters={onOpenFilters} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  clip: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: BAR_HEIGHT + Spacing.sm,
    overflow: 'hidden',
    zIndex: 2,
  },
  bar: {
    height: BAR_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
});
