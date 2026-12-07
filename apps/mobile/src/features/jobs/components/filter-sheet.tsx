import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { IconButton } from '@/components/ui/icon-button';
import { Icons } from '@/components/ui/icon';
import type { JobCategory, JobType, Option } from '@/constants/jobs';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type FeedFilters = { category?: JobCategory; type?: JobType };

type FilterSheetProps = {
  visible: boolean;
  value: FeedFilters;
  categories: Option<JobCategory>[];
  jobTypes: Option<JobType>[];
  onApply: (filters: FeedFilters) => void;
  onClose: () => void;
};

export function FilterSheet({ visible, value, categories, jobTypes, onApply, onClose }: FilterSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState<FeedFilters>(value);

  const onShow = () => setDraft(value);
  const apply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onShow={onShow} onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: theme.overlay }]} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.surface, paddingBottom: insets.bottom + Spacing.lg }]}>
          <View style={[styles.handle, { backgroundColor: theme.border }]} />
          <View style={styles.header}>
            <AppText variant="heading">Filters</AppText>
            <IconButton icon={Icons.close} color="textSecondary" accessibilityLabel="Close filters" onPress={onClose} />
          </View>

          <FilterGroup
            title="Category"
            options={categories}
            selected={draft.category}
            onSelect={(category) => setDraft((d) => ({ ...d, category }))}
          />
          <FilterGroup
            title="Job type"
            options={jobTypes}
            selected={draft.type}
            onSelect={(type) => setDraft((d) => ({ ...d, type }))}
          />

          <View style={styles.actions}>
            <View style={styles.action}>
              <Button title="Clear all" variant="outline" onPress={() => setDraft({})} fullWidth />
            </View>
            <View style={styles.action}>
              <Button title="Show results" onPress={apply} fullWidth />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

type FilterGroupProps<T extends string> = {
  title: string;
  options: Option<T>[];
  selected: T | undefined;
  onSelect: (value: T | undefined) => void;
};

function FilterGroup<T extends string>({ title, options, selected, onSelect }: FilterGroupProps<T>) {
  return (
    <View style={styles.group}>
      <AppText variant="label" color="textSecondary">
        {title}
      </AppText>
      <View style={styles.chips}>
        <Chip label="Any" selected={selected === undefined} onPress={() => onSelect(undefined)} />
        {options.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            selected={option.value === selected}
            onPress={() => onSelect(option.value === selected ? undefined : option.value)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    gap: Spacing.xl,
  },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: Radius.full },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: -Spacing.md },
  group: { gap: Spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  actions: { flexDirection: 'row', gap: Spacing.md },
  action: { flex: 1 },
});
