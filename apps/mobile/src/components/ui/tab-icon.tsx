import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/icon';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function TabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  const theme = useTheme();
  const active = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    active.value = withTiming(focused ? 1 : 0, { duration: 220 });
  }, [active, focused]);

  const pill = useAnimatedStyle(() => ({
    opacity: active.value,
    transform: [{ scaleX: 0.5 + 0.5 * active.value }],
  }));

  return (
    <View style={styles.box}>
      <Animated.View style={[styles.pill, { backgroundColor: theme.primarySoft }, pill]} />
      <Icon name={name} size={22} color={focused ? 'primary' : 'textSecondary'} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: 56, height: 30, alignItems: 'center', justifyContent: 'center' },
  pill: { ...StyleSheet.absoluteFill, borderRadius: Radius.full },
});
