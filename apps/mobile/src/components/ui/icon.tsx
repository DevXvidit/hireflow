import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';

import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type IconName = { ios: SFSymbol; android: AndroidSymbol };

type IconProps = {
  name: IconName;
  size?: number;
  color?: ThemeColor;
};

export function Icon({ name, size = 24, color = 'text' }: IconProps) {
  const theme = useTheme();
  return (
    <SymbolView
      name={{ ios: name.ios, android: name.android, web: name.android }}
      size={size}
      tintColor={theme[color]}
    />
  );
}

export const Icons = {
  home: { ios: 'house', android: 'home' },
  bookmark: { ios: 'bookmark', android: 'bookmark' },
  bookmarkFilled: { ios: 'bookmark.fill', android: 'bookmark_added' },
  back: { ios: 'chevron.left', android: 'arrow_back' },
  person: { ios: 'person', android: 'person' },
  camera: { ios: 'camera.fill', android: 'photo_camera' },
  profile: { ios: 'person.crop.circle', android: 'account_circle' },
  search: { ios: 'magnifyingglass', android: 'search' },
  briefcase: { ios: 'briefcase', android: 'work' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning' },
  checkCircle: { ios: 'checkmark.circle.fill', android: 'check_circle' },
  inbox: { ios: 'tray', android: 'inbox' },
  location: { ios: 'mappin.and.ellipse', android: 'location_on' },
  clock: { ios: 'clock', android: 'schedule' },
  close: { ios: 'xmark.circle.fill', android: 'cancel' },
  money: { ios: 'banknote', android: 'payments' },
  edit: { ios: 'pencil', android: 'edit' },
  add: { ios: 'plus', android: 'add' },
  logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right' },
  mail: { ios: 'envelope', android: 'mail' },
  filter: { ios: 'line.3.horizontal.decrease', android: 'tune' },
} as const satisfies Record<string, IconName>;
