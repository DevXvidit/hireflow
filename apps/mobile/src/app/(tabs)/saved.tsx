import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icons } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-views';
import { Spacing } from '@/constants/theme';
import { BookmarkButton } from '@/features/bookmarks/components/bookmark-button';
import { useSavedJobs } from '@/features/bookmarks/hooks';
import { JobCard } from '@/features/jobs/components/job-card';
import { useTheme } from '@/hooks/use-theme';
import type { JobSummary } from '@/types/job';

const openJob = (job: JobSummary) => router.push(`/jobs/${job.id}`);

export default function SavedScreen() {
  const theme = useTheme();
  const saved = useSavedJobs();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await saved.refetch();
    setRefreshing(false);
  };

  const onEndReached = () => {
    if (saved.hasNextPage && !saved.isFetchingNextPage) void saved.fetchNextPage();
  };

  const renderBody = () => {
    if (saved.isPending) return <LoadingState message="Loading saved jobs…" />;

    if (saved.isError && saved.jobs.length === 0) {
      return (
        <ErrorState
          title="Couldn't load saved jobs"
          message={saved.error.message}
          onRetry={() => void saved.refetch()}
          retrying={saved.isRefetching}
        />
      );
    }

    return (
      <FlatList
        data={saved.jobs}
        keyExtractor={(job) => job.id}
        renderItem={({ item }) => <JobCard job={item} onPress={openJob} action={<BookmarkButton jobId={item.id} />} />}
        contentContainerStyle={styles.list}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} colors={[theme.primary]} />
        }
        ListHeaderComponent={
          saved.total > 0 ? (
            <AppText variant="caption" color="textSecondary">
              {saved.total} saved {saved.total === 1 ? 'job' : 'jobs'}
            </AppText>
          ) : undefined
        }
        ListEmptyComponent={
          <EmptyState
            icon={Icons.bookmark}
            title="No saved jobs"
            message="Tap the bookmark on any job to keep it here."
            actionTitle="Browse jobs"
            onAction={() => router.navigate('/')}
          />
        }
        ListFooterComponent={
          saved.isFetchingNextPage ? <ActivityIndicator style={styles.footer} color={theme.primary} /> : undefined
        }
      />
    );
  };

  return (
    <Screen title="Saved" scroll={false} withTabBar>
      {renderBody()}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.md, flexGrow: 1 },
  footer: { paddingVertical: Spacing.lg },
});
