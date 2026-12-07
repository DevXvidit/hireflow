import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Icon, Icons } from '@/components/ui/icon';
import { FALLBACK_JOB_META, labelFor } from '@/constants/jobs';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useCompanyTint, useTheme } from '@/hooks/use-theme';
import { formatSalary, timeAgo } from '@/lib/format';
import type { JobSummary } from '@/types/job';

type JobCardProps = {
  job: JobSummary;
  onPress?: (job: JobSummary) => void;
  action?: ReactNode;
};

export const JobCard = memo(function JobCard({ job, onPress, action }: JobCardProps) {
  const theme = useTheme();

  return (
    <Card onPress={onPress ? () => onPress(job) : undefined} style={styles.card}>
      <View style={styles.header}>
        <CompanyLogo company={job.company} />
        <View style={styles.titleBlock}>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {job.title}
          </AppText>
          <AppText variant="caption" color="textSecondary" numberOfLines={1}>
            {job.company}
          </AppText>
        </View>
        {action}
      </View>

      <View style={styles.tagsRow}>
        <View style={styles.tags}>
          <Tag label={labelFor(FALLBACK_JOB_META.jobTypes, job.type)} />
          <Tag label={labelFor(FALLBACK_JOB_META.categories, job.category)} />
        </View>
        <AppText variant="small" color="textSecondary">
          {timeAgo(job.createdAt)}
        </AppText>
      </View>

      <View style={[styles.footer, { borderTopColor: theme.border }]}>
        <View style={styles.location}>
          <Icon name={Icons.location} size={16} color="textSecondary" />
          <AppText variant="caption" color="textSecondary" numberOfLines={1} style={styles.shrink}>
            {job.location}
          </AppText>
        </View>
        <AppText variant="label" color="accentText">
          {formatSalary(job.salary)}
        </AppText>
      </View>
    </Card>
  );
});

export function CompanyLogo({ company, size = 46 }: { company: string; size?: number }) {
  const tint = useCompanyTint(company);
  const letterSize = Math.round(size * 0.44);
  return (
    <View
      style={[styles.logo, { width: size, height: size, borderRadius: size * 0.3, backgroundColor: tint.bg }]}>
      <AppText style={{ ...Typography.heading, fontSize: letterSize, lineHeight: letterSize * 1.2, color: tint.fg }}>
        {company.trim().charAt(0).toUpperCase()}
      </AppText>
    </View>
  );
}

export function Tag({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: theme.surfaceMuted }]}>
      <AppText variant="small" color="textSecondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md },
  header: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  logo: { alignItems: 'center', justifyContent: 'center' },
  titleBlock: { flex: 1, gap: 2 },
  tagsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.sm },
  tags: { flexDirection: 'row', gap: Spacing.xs, flexWrap: 'wrap', flexShrink: 1 },
  tag: { paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  location: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, flexShrink: 1 },
  shrink: { flexShrink: 1 },
});
