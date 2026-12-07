import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, RefreshControl, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useAuthStore } from '@/features/auth/store';
import { BookmarkButton } from '@/features/bookmarks/components/bookmark-button';
import { FeedCount } from '@/features/jobs/components/feed-count';
import { FeedEmpty } from '@/features/jobs/components/feed-empty';
import { FeedHero, FeedTopBar } from '@/features/jobs/components/feed-hero';
import { FilterSheet, type FeedFilters } from '@/features/jobs/components/filter-sheet';
import { JobCard } from '@/features/jobs/components/job-card';
import { QuickSearchBar } from '@/features/jobs/components/quick-search-bar';
import { useJobMeta, useJobsFeed } from '@/features/jobs/hooks';
import { useDebounce } from '@/hooks/use-debounce';
import { useQuickReturn } from '@/hooks/use-quick-return';
import { useTheme } from '@/hooks/use-theme';
import type { JobSummary } from '@/types/job';

const openJob = (job: JobSummary) => router.push(`/jobs/${job.id}`);

export default function HomeScreen() {
  const theme = useTheme();
  const user = useAuthStore((s) => s.user);
  const isRecruiter = user?.role === 'recruiter';
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FeedFilters>({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const q = useDebounce(search.trim(), 400);
  const quickReturn = useQuickReturn();
  const openFilters = () => setFiltersOpen(true);

  const meta = useJobMeta();
  const feed = useJobsFeed({ q, ...filters });
  const activeFilters = Number(filters.category !== undefined) + Number(filters.type !== undefined);
  const hasFilters = q.length > 0 || activeFilters > 0;

  const onRefresh = async () => {
    setRefreshing(true);
    await feed.refetch();
    setRefreshing(false);
  };

  const onEndReached = () => {
    if (feed.hasNextPage && !feed.isFetchingNextPage && !feed.isPlaceholderData) void feed.fetchNextPage();
  };

  const clearFilters = () => {
    setSearch('');
    setFilters({});
  };

  const header = (
    <>
      <FeedHero
        name={user?.name ?? ''}
        isRecruiter={isRecruiter}
        search={search}
        onSearch={setSearch}
        activeFilters={activeFilters}
        onOpenFilters={openFilters}
        onPostJob={() => router.push('/jobs/new')}
        onLayout={quickReturn.onAnchorLayout}
      />
      {!feed.isPending && !(feed.isError && feed.jobs.length === 0) && (
        <FeedCount
          total={feed.total}
          hasFilters={hasFilters}
          updating={feed.isFetching && !refreshing && !feed.isFetchingNextPage}
          onClear={clearFilters}
        />
      )}
    </>
  );

  return (
    <Screen
      scroll={false}
      withTabBar
      padded={false}
      heroAttached
      hero={
        <FeedTopBar
          name={user?.name ?? ''}
          avatarUrl={user?.avatarUrl}
          onOpenProfile={() => router.navigate('/profile')}
        />
      }>
      <Animated.FlatList
        data={feed.jobs}
        keyExtractor={(job) => job.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <JobCard job={item} onPress={openJob} action={<BookmarkButton jobId={item.id} />} />
          </View>
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.empty}>
            <FeedEmpty
              loading={feed.isPending}
              error={feed.isError ? feed.error : null}
              onRetry={() => void feed.refetch()}
              retrying={feed.isRefetching}
              hasFilters={hasFilters}
              onClearFilters={clearFilters}
            />
          </View>
        }
        ListFooterComponent={
          feed.isFetchingNextPage ? (
            <ActivityIndicator style={styles.footer} color={theme.primary} />
          ) : !feed.hasNextPage && feed.jobs.length > 0 ? (
            <AppText variant="caption" color="textSecondary" align="center" style={styles.footer}>
              You&apos;re all caught up
            </AppText>
          ) : undefined
        }
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        onScroll={quickReturn.onScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} colors={[theme.primary]} />
        }
      />
      <QuickSearchBar
        progress={quickReturn.progress}
        search={search}
        onSearch={setSearch}
        activeFilters={activeFilters}
        onOpenFilters={openFilters}
      />
      <FilterSheet
        visible={filtersOpen}
        value={filters}
        categories={meta.data?.categories ?? []}
        jobTypes={meta.data?.jobTypes ?? []}
        onApply={setFilters}
        onClose={() => setFiltersOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingBottom: Spacing.lg },
  item: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md },
  empty: { flex: 1, minHeight: 320 },
  footer: { paddingVertical: Spacing.lg },
});
