import { router, useLocalSearchParams } from 'expo-router';

import { BackButton } from '@/components/ui/back-button';
import { Screen } from '@/components/ui/screen';
import { ErrorState, LoadingState } from '@/components/ui/state-views';
import { useRefreshSavedJobs } from '@/features/bookmarks/hooks';
import { JobForm } from '@/features/jobs/components/job-form';
import { useJob, useUpdateJob } from '@/features/jobs/hooks';
import { toJobFormValues } from '@/features/jobs/schemas';
import type { JobInput } from '@/types/job';

export default function EditJobScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const job = useJob(id);
  const updateJob = useUpdateJob(id);
  const refreshSavedJobs = useRefreshSavedJobs();

  const save = async (input: JobInput) => {
    await updateJob.mutateAsync(input);
    void refreshSavedJobs();
    router.back();
  };

  if (job.isPending) {
    return (
      <Screen header={<BackButton />}>
        <LoadingState message="Loading job…" />
      </Screen>
    );
  }

  if (job.isError) {
    return (
      <Screen header={<BackButton />}>
        <ErrorState
          title="Couldn't load this job"
          message={job.error.message}
          onRetry={() => void job.refetch()}
          retrying={job.isRefetching}
        />
      </Screen>
    );
  }

  return (
    <Screen header={<BackButton />} title="Edit job">
      <JobForm defaultValues={toJobFormValues(job.data)} submitLabel="Save changes" onSubmit={save} />
    </Screen>
  );
}
