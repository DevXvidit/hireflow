import { IconButton } from '@/components/ui/icon-button';
import { showDialog } from '@/components/ui/dialog';
import { Icons } from '@/components/ui/icon';

import { useIsJobSaved, useToggleBookmark } from '../hooks';

export function BookmarkButton({ jobId }: { jobId: string }) {
  const { data: saved = false, isPending } = useIsJobSaved(jobId);
  const toggle = useToggleBookmark();

  const onPress = () =>
    toggle.mutate(
      { jobId, save: !saved },
      { onError: (error) => showDialog("Couldn't update saved jobs", error.message) },
    );

  return (
    <IconButton
      icon={saved ? Icons.bookmarkFilled : Icons.bookmark}
      color={saved ? 'primary' : 'textSecondary'}
      accessibilityLabel={saved ? 'Remove from saved jobs' : 'Save job'}
      onPress={onPress}
      disabled={isPending}
    />
  );
}
