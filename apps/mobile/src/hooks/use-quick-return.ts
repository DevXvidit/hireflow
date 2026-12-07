import type { LayoutChangeEvent } from 'react-native';
import { useAnimatedScrollHandler, useSharedValue, withTiming } from 'react-native-reanimated';

const DIRECTION_THRESHOLD = 6;

export function useQuickReturn() {
  const progress = useSharedValue(0);
  const target = useSharedValue(0);
  const lastY = useSharedValue(0);
  const revealAfter = useSharedValue(Number.MAX_SAFE_INTEGER);

  const onScroll = useAnimatedScrollHandler((event) => {
    const y = event.contentOffset.y;
    const dy = y - lastY.value;
    lastY.value = y;

    let next = target.value;
    if (y < revealAfter.value) next = 0;
    else if (dy < -DIRECTION_THRESHOLD) next = 1;
    else if (dy > DIRECTION_THRESHOLD) next = 0;

    if (next !== target.value) {
      target.value = next;
      progress.value = withTiming(next, { duration: 220 });
    }
  });

  const onAnchorLayout = (event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    revealAfter.set(y + height);
  };

  return { progress, onScroll, onAnchorLayout };
}
