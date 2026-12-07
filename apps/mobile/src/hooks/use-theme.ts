import { Colors, CompanyTints, type ThemeColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useTheme(): ThemeColors {
  const scheme = useColorScheme();
  return Colors[scheme === 'dark' ? 'dark' : 'light'];
}

export function useCompanyTint(company: string): { bg: string; fg: string } {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const tints = CompanyTints[scheme];
  let hash = 0;
  for (const char of company) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tints[hash % tints.length];
}
