import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { showDialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

import { useDeleteJob } from '../hooks';

type OwnerActionsProps = {
  jobId: string;
  onDeleted: () => void;
};

export function OwnerActions({ jobId, onDeleted }: OwnerActionsProps) {
  const deleteJob = useDeleteJob();

  const remove = () =>
    deleteJob.mutate(jobId, {
      onSuccess: onDeleted,
      onError: (error) => showDialog("Couldn't delete the job", error.message),
    });

  const confirmDelete = () =>
    showDialog('Delete this job?', "It will be removed from the feed and from everyone's saved jobs.", [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: remove },
    ]);

  return (
    <>
      <View style={styles.action}>
        <Button title="Edit" variant="outline" onPress={() => router.push(`/jobs/${jobId}/edit`)} fullWidth />
      </View>
      <View style={styles.action}>
        <Button title="Delete" variant="danger" onPress={confirmDelete} loading={deleteJob.isPending} fullWidth />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  action: { flex: 1 },
});
