import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Brand } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const MARK_SIZE = 160;

export function BrandSplash({ onFinish }: { onFinish: () => void }) {
  const dark = useColorScheme() === 'dark';
  const reduceMotion = useReducedMotion();
  const fade = useSharedValue(1);
  const lift = useSharedValue(0);

  useEffect(() => {
    const ease = Easing.bezier(0.33, 0, 0.15, 1);
    if (!reduceMotion) {
      lift.value = withTiming(1, { duration: 520, easing: ease, reduceMotion: ReduceMotion.Never });
    }
    fade.value = withDelay(
      reduceMotion ? 0 : 260,
      withTiming(0, { duration: 360, easing: ease, reduceMotion: ReduceMotion.Never }, (finished) => {
        if (finished) scheduleOnRN(onFinish);
      }),
    );
  }, [fade, lift, onFinish, reduceMotion]);

  const backdrop = useAnimatedStyle(() => ({ opacity: fade.value }));
  const mark = useAnimatedStyle(() => ({
    transform: [{ translateY: -24 * lift.value }, { scale: 1 + 0.12 * lift.value }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.root, { backgroundColor: dark ? Brand.night : Brand.jade }, backdrop]}>
      <Animated.View style={mark}>
        <Image
          source={require('../../../assets/images/splash-icon.png')}
          style={styles.mark}
          contentFit="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  mark: { width: MARK_SIZE, height: MARK_SIZE },
});
