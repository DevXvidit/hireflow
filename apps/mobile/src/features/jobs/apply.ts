import { Linking } from 'react-native';

import { showDialog } from '@/components/ui/dialog';
import type { JobDetail } from '@/types/job';

import { isEmailAddress } from './schemas';

export function applyLabel(job: JobDetail): string {
  return isEmailAddress(job.applyTo) ? 'Apply via email' : 'Apply on website';
}

export async function applyToJob(job: JobDetail): Promise<void> {
  const byEmail = isEmailAddress(job.applyTo);
  const subject = encodeURIComponent(`Application: ${job.title} at ${job.company}`);
  const body = encodeURIComponent(`Hi,\n\nI'd like to apply for the ${job.title} role at ${job.company}.\n\n`);
  const url = byEmail ? `mailto:${job.applyTo}?subject=${subject}&body=${body}` : job.applyTo;

  try {
    await Linking.openURL(url);
  } catch {
    showDialog(
      byEmail ? 'No email app found' : "Couldn't open the link",
      byEmail ? `Send your application to ${job.applyTo}.` : job.applyTo,
    );
  }
}
