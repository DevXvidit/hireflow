import { useRef, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon, Icons, type IconName } from '@/components/ui/icon';
import { Logo } from '@/components/ui/logo';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Slide = { key: string; icon: IconName; title: string; text: string };

const SLIDES: Slide[] = [
  {
    key: 'find',
    icon: Icons.search,
    title: 'Find your next job',
    text: 'Browse openings and filter by category to find the right fit.',
  },
  {
    key: 'save',
    icon: Icons.bookmark,
    title: 'Save what you like',
    text: "Bookmark jobs and come back to them when you're ready to apply.",
  },
  {
    key: 'hire',
    icon: Icons.briefcase,
    title: 'Hire great people',
    text: 'Recruiters can post a job in minutes and reach candidates fast.',
  },
];

export function IntroSlides({ onDone }: { onDone: () => void }) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;

  const goNext = () => {
    if (isLast) return onDone();
    listRef.current?.scrollToIndex({ index: index + 1 });
  };

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Logo size={30} />
        {!isLast && <Button title="Skip" variant="ghost" onPress={onDone} />}
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.panel, { backgroundColor: theme.hero }]}>
              <View style={[styles.spark, { backgroundColor: theme.accent }]} />
              <Icon name={item.icon} size={88} color="onHero" />
            </View>
            <View style={styles.copy}>
              <AppText variant="display">{item.title}</AppText>
              <AppText color="textSecondary">{item.text}</AppText>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((slide, i) => (
            <View
              key={slide.key}
              style={[
                styles.dot,
                { backgroundColor: i === index ? theme.primary : theme.border },
                i === index && styles.dotActive,
              ]}
            />
          ))}
        </View>
        <Button title={isLast ? 'Get started' : 'Next'} onPress={goNext} fullWidth />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingHorizontal: Spacing.lg,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  panel: {
    flex: 1,
    maxHeight: 340,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spark: {
    position: 'absolute',
    top: Spacing.xl,
    right: Spacing.xl,
    width: 28,
    height: 28,
    borderRadius: Radius.full,
  },
  copy: { gap: Spacing.sm, paddingBottom: Spacing.lg },
  footer: { gap: Spacing.xl, paddingHorizontal: Spacing.lg },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sm },
  dot: { width: 8, height: 8, borderRadius: Radius.full },
  dotActive: { width: 24 },
});
