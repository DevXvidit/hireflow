import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { SearchBar } from './search-bar';

type FeedTopBarProps = {
  name: string;
  avatarUrl?: string | null;
  onOpenProfile: () => void;
};

export function FeedTopBar({ name, avatarUrl, onOpenProfile }: FeedTopBarProps) {
  return (
    <View style={styles.topRow}>
      <Logo size={30} inverse />
      <Pressable onPress={onOpenProfile} accessibilityRole="button" accessibilityLabel="Open profile" hitSlop={8}>
        <Avatar name={name} uri={avatarUrl} size={36} />
      </Pressable>
    </View>
  );
}

type FeedHeroProps = {
  name: string;
  isRecruiter: boolean;
  search: string;
  onSearch: (text: string) => void;
  activeFilters: number;
  onOpenFilters: () => void;
  onPostJob: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

export function FeedHero({
  name,
  isRecruiter,
  search,
  onSearch,
  activeFilters,
  onOpenFilters,
  onPostJob,
  onLayout,
}: FeedHeroProps) {
  const theme = useTheme();
  const firstName = name.split(' ')[0];

  return (
    <View style={[styles.hero, { backgroundColor: theme.hero }]} onLayout={onLayout}>
      <View style={styles.headline}>
        {firstName ? (
          <AppText variant="bodyStrong" color="onHeroMuted">
            Hi {firstName}
          </AppText>
        ) : null}
        <AppText variant="title" color="onHero">
          {isRecruiter ? 'Hire your next teammate' : 'Find work that fits you'}
        </AppText>
      </View>

      {isRecruiter && (
        <View style={styles.action}>
          <Button title="Post a job" variant="accent" onPress={onPostJob} />
        </View>
      )}

      <SearchBar value={search} onChangeText={onSearch} activeFilters={activeFilters} onOpenFilters={onOpenFilters} />
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  hero: {
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
  headline: { gap: Spacing.xs },
  action: { flexDirection: 'row' },
});
