import type { Salary } from '@/types/job';

function compactINR(value: number): string {
  if (value >= 10_000_000) return `${trim(value / 10_000_000)}Cr`;
  if (value >= 100_000) return `${trim(value / 100_000)}L`;
  if (value >= 1_000) return `${trim(value / 1_000)}K`;
  return String(value);
}

function compactIntl(value: number): string {
  if (value >= 1_000_000) return `${trim(value / 1_000_000)}M`;
  if (value >= 1_000) return `${trim(value / 1_000)}K`;
  return String(value);
}

function trim(value: number): string {
  return value.toFixed(1).replace(/\.0$/, '');
}

export function formatSalary({ min, max, currency }: Salary): string {
  const symbol = currency === 'INR' ? '₹' : '$';
  const compact = currency === 'INR' ? compactINR : compactIntl;
  const range = min === max ? compact(min) : `${compact(min)} – ${symbol}${compact(max)}`;
  return `${symbol}${range} / yr`;
}

export function timeAgo(iso: string, now: number = Date.now()): string {
  const seconds = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}
