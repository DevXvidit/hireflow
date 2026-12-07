import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BackButton } from '@/components/ui/back-button';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { ErrorState, LoadingState } from '@/components/ui/state-views';
import { useAuthStore } from '@/features/auth/store';
import { BookmarkButton } from '@/features/bookmarks/components/bookmark-button';
import { useRefreshSavedJobs } from '@/features/bookmarks/hooks';
import { applyLabel, applyToJob } from '@/features/jobs/apply';
import { JobDetails } from '@/features/jobs/components/job-details';
import { OwnerActions } from '@/features/jobs/components/owner-actions';
import { useJob } from '@/features/jobs/hooks';
import { AppError } from '@/lib/api-client';

export default function JobDetailScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const user = useAuthStore((s) => s.user);
  const refreshSavedJobs = useRefreshSavedJobs();
  const job = useJob(id);

  const header = (
    <>
      <BackButton />
      {job.data && <BookmarkButton jobId={job.data.id} />}
    </>
  );

  if (job.isPending) {
    return (
      <Screen header={header}>
        <LoadingState message="Loading job…" />
      </Screen>
    );
  }

  if (job.isError) {
    const notFound = job.error instanceof AppError && job.error.status === 404;
    return (
      <Screen header={header}>
        <ErrorState
          title={notFound ? 'Job not found' : "Couldn't load this job"}
          message={job.error.message}
          onRetry={notFound ? undefined : () => void job.refetch()}
          retrying={job.isRefetching}
        />
      </Screen>
    );
  }

  const onDeleted = () => {
    void refreshSavedJobs();
    router.back();
  };

  const isOwner = job.data.postedBy.id === user?.id;
  const footer = isOwner ? (
    <OwnerActions jobId={job.data.id} onDeleted={onDeleted} />
  ) : user?.role === 'candidate' ? (
    <View style={styles.apply}>
      <Button title={applyLabel(job.data)} onPress={() => void applyToJob(job.data)} fullWidth />
    </View>
  ) : undefined;

  return (
    <Screen header={header} footer={footer}>
      <JobDetails job={job.data} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  apply: { flex: 1 },
});
