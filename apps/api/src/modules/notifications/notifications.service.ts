import { env } from '../../config/env';
import { User } from '../users/user.model';

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
const BATCH_SIZE = 100;
export const JOBS_CHANNEL_ID = 'jobs';

type PushMessage = {
  to: string;
  title: string;
  body: string;
  data: Record<string, string>;
  sound: 'default';
  channelId: string;
};

type PushTicket =
  | { status: 'ok'; id: string }
  | { status: 'error'; message: string; details?: { error?: string } };

function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size));
  return chunks;
}

async function sendBatch(messages: PushMessage[]): Promise<PushTicket[]> {
  const response = await fetch(EXPO_PUSH_URL, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(messages),
  });
  if (!response.ok) {
    throw new Error(`Expo push request failed (${response.status}): ${await response.text()}`);
  }
  const body = (await response.json()) as { data?: PushTicket[] };
  return body.data ?? [];
}

export async function sendPush(messages: PushMessage[]): Promise<void> {
  const deadTokens: string[] = [];

  for (const batch of chunk(messages, BATCH_SIZE)) {
    const tickets = await sendBatch(batch);
    tickets.forEach((ticket, index) => {
      if (ticket.status !== 'error') return;
      if (ticket.details?.error === 'DeviceNotRegistered') deadTokens.push(batch[index].to);
      else console.error('Push notification failed', ticket.message);
    });
  }

  if (deadTokens.length > 0) {
    await User.updateMany({ pushTokens: { $in: deadTokens } }, { $pull: { pushTokens: { $in: deadTokens } } });
  }
}

export async function notifyNewJob(job: { id: string; title: string; company: string; location: string }): Promise<void> {
  if (env.NODE_ENV === 'test') return;

  const candidates = await User.find({ role: 'candidate', 'pushTokens.0': { $exists: true } }).select('+pushTokens');
  const tokens = [...new Set(candidates.flatMap((candidate) => candidate.pushTokens))];
  if (tokens.length === 0) return;

  await sendPush(
    tokens.map((to) => ({
      to,
      title: `New job: ${job.title}`,
      body: `${job.company} · ${job.location}`,
      data: { type: 'new-job', jobId: job.id },
      sound: 'default',
      channelId: JOBS_CHANNEL_ID,
    })),
  );
}
