import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenProps = {
  children: ReactNode;
  title?: string;
  scroll?: boolean;
  withTabBar?: boolean;
  header?: ReactNode;
  hero?: ReactNode;
  heroAttached?: boolean;
  padded?: boolean;
  footer?: ReactNode;
};

export function Screen({
  children,
  title,
  scroll = true,
  withTabBar = false,
  header,
  hero,
  heroAttached = false,
  padded = true,
  footer,
}: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const bottomInset = withTabBar ? 0 : insets.bottom;

  const padding = !padded
    ? undefined
    : {
        paddingTop: header ? Spacing.sm : hero ? Spacing.lg : insets.top + Spacing.lg,
        paddingBottom: footer ? Spacing.lg : bottomInset + Spacing.lg,
        paddingHorizontal: Spacing.lg,
      };

  const content = (
    <>
      {title && <AppText variant="title">{title}</AppText>}
      {children}
    </>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.root, { backgroundColor: theme.background }]}>
      {header && <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>{header}</View>}
      {hero && (
        <View
          style={[
            styles.hero,
            heroAttached && styles.heroAttached,
            { paddingTop: insets.top + Spacing.md, backgroundColor: theme.hero },
          ]}>
          {hero}
        </View>
      )}
      {scroll ? (
        <ScrollView
          style={styles.root}
          contentContainerStyle={[styles.content, padding]}
          keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.root, styles.content, padding]}>{content}</View>
      )}
      {footer && (
        <View
          style={[
            styles.footer,
            { paddingBottom: bottomInset + Spacing.md, borderTopColor: theme.border, backgroundColor: theme.surface },
          ]}>
          {footer}
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flexGrow: 1, gap: Spacing.lg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  hero: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    gap: Spacing.lg,
  },
  heroAttached: {
    paddingBottom: Spacing.sm,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    zIndex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
