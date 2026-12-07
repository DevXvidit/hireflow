import { Icons } from '@/components/ui/icon';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-views';

type FeedEmptyProps = {
  loading: boolean;
  error: Error | null;
  onRetry: () => void;
  retrying: boolean;
  hasFilters: boolean;
  onClearFilters: () => void;
};

export function FeedEmpty({ loading, error, onRetry, retrying, hasFilters, onClearFilters }: FeedEmptyProps) {
  if (loading) return <LoadingState message="Loading jobs…" />;
  if (error) {
    return <ErrorState title="Couldn't load jobs" message={error.message} onRetry={onRetry} retrying={retrying} />;
  }
  if (hasFilters) {
    return (
      <EmptyState
        icon={Icons.search}
        title="No matching jobs"
        message="Try a different keyword or fewer filters."
        actionTitle="Clear filters"
        onAction={onClearFilters}
      />
    );
  }
  return <EmptyState icon={Icons.briefcase} title="No jobs yet" message="New openings will show up here." />;
}
