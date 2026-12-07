import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, Icons, type IconName } from '@/components/ui/icon';
import { FALLBACK_JOB_META, labelFor } from '@/constants/jobs';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatSalary, timeAgo } from '@/lib/format';
import type { JobDetail } from '@/types/job';

import { CompanyLogo, Tag } from './job-card';

export function JobDetails({ job }: { job: JobDetail }) {
  const theme = useTheme();

  return (
    <>
      <View style={styles.hero}>
        <CompanyLogo company={job.company} size={64} />
        <View style={styles.heroText}>
          <AppText variant="title">{job.title}</AppText>
          <AppText variant="bodyStrong" color="textSecondary">
            {job.company}
          </AppText>
        </View>
        <View style={styles.tags}>
          <Tag label={labelFor(FALLBACK_JOB_META.jobTypes, job.type)} />
          <Tag label={labelFor(FALLBACK_JOB_META.categories, job.category)} />
        </View>
      </View>

      <View style={styles.grid}>
        <Fact
          icon={Icons.money}
          label="Salary"
          value={formatSalary(job.salary)}
          background={theme.accentSoft}
          tone="accentText"
        />
        <Fact icon={Icons.location} label="Location" value={job.location} background={theme.surface} />
        <Fact icon={Icons.clock} label="Posted" value={timeAgo(job.createdAt)} background={theme.surface} />
        <Fact icon={Icons.person} label="Recruiter" value={job.postedBy.name} background={theme.surface} />
      </View>

      <View style={[styles.section, { borderTopColor: theme.border }]}>
        <AppText variant="heading">About the role</AppText>
        <AppText color="textSecondary">{job.description}</AppText>
      </View>
    </>
  );
}

type FactProps = {
  icon: IconName;
  label: string;
  value: string;
  background: string;
  tone?: ThemeColor;
};

function Fact({ icon, label, value, background, tone = 'primary' }: FactProps) {
  const theme = useTheme();
  return (
    <View style={[styles.fact, { backgroundColor: background, borderColor: theme.border }]}>
      <Icon name={icon} size={20} color={tone} />
      <AppText variant="small" color="textSecondary">
        {label}
      </AppText>
      <AppText variant="label" color={tone === 'primary' ? 'text' : tone} numberOfLines={2}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { gap: Spacing.md, paddingTop: Spacing.sm },
  heroText: { gap: Spacing.xs },
  tags: { flexDirection: 'row', gap: Spacing.xs, flexWrap: 'wrap' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  fact: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: Spacing.xs,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
  },
  section: { gap: Spacing.sm, paddingTop: Spacing.lg, borderTopWidth: StyleSheet.hairlineWidth },
});
