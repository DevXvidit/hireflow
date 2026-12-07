import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AvatarProps = {
  name: string;
  uri?: string | null;
  size?: number;
};

function initialsOf(name: string): string {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || '?'
  );
}

export function Avatar({ name, uri, size = 80 }: AvatarProps) {
  const theme = useTheme();
  const frame = { width: size, height: size, backgroundColor: theme.primarySoft };

  if (uri) {
    return <Image source={{ uri }} style={[styles.avatar, frame]} contentFit="cover" transition={150} />;
  }

  return (
    <View style={[styles.avatar, frame]}>
      <AppText variant={size >= 64 ? 'heading' : 'label'} color="primary">
        {initialsOf(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { borderRadius: Radius.full, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
});
