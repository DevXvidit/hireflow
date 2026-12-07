import { router } from 'expo-router';

import { AppText } from '@/components/ui/app-text';
import { BackButton } from '@/components/ui/back-button';
import { Screen } from '@/components/ui/screen';
import { JobForm } from '@/features/jobs/components/job-form';
import { useCreateJob } from '@/features/jobs/hooks';
import { EMPTY_JOB_FORM } from '@/features/jobs/schemas';
import type { JobInput } from '@/types/job';

export default function PostJobScreen() {
  const createJob = useCreateJob();

  const post = async (input: JobInput) => {
    const job = await createJob.mutateAsync(input);
    router.replace(`/jobs/${job.id}`);
  };

  return (
    <Screen header={<BackButton />} title="Post a job">
      <AppText color="textSecondary">Candidates see new jobs at the top of their feed.</AppText>
      <JobForm defaultValues={EMPTY_JOB_FORM} submitLabel="Post job" onSubmit={post} />
    </Screen>
  );
}
