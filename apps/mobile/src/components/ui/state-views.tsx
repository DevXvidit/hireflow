import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon, Icons, type IconName } from '@/components/ui/icon';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function LoadingState({ message }: { message?: string }) {
  const theme = useTheme();
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={theme.primary} />
      {message && (
        <AppText variant="caption" color="textSecondary" align="center">
          {message}
        </AppText>
      )}
    </View>
  );
}

function IconBadge({ icon, tone }: { icon: IconName; tone: 'primary' | 'danger' }) {
  const theme = useTheme();
  const background = tone === 'danger' ? theme.dangerSoft : theme.primarySoft;
  const color: ThemeColor = tone === 'danger' ? 'danger' : 'primary';
  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <Icon name={icon} size={34} color={color} />
    </View>
  );
}

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retrying?: boolean;
};

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retrying,
}: ErrorStateProps) {
  return (
    <View style={styles.center}>
      <IconBadge icon={Icons.warning} tone="danger" />
      <View style={styles.text}>
        <AppText variant="heading" align="center">
          {title}
        </AppText>
        {message && (
          <AppText color="textSecondary" align="center">
            {message}
          </AppText>
        )}
      </View>
      {onRetry && <Button title="Try again" variant="outline" onPress={onRetry} loading={retrying} />}
    </View>
  );
}

type EmptyStateProps = {
  icon?: IconName;
  title: string;
  message?: string;
  actionTitle?: string;
  onAction?: () => void;
};

export function EmptyState({ icon = Icons.inbox, title, message, actionTitle, onAction }: EmptyStateProps) {
  return (
    <View style={styles.center}>
      <IconBadge icon={icon} tone="primary" />
      <View style={styles.text}>
        <AppText variant="heading" align="center">
          {title}
        </AppText>
        {message && (
          <AppText color="textSecondary" align="center">
            {message}
          </AppText>
        )}
      </View>
      {actionTitle && onAction && <Button title={actionTitle} onPress={onAction} />}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
    padding: Spacing.xl,
  },
  badge: {
    width: 80,
    height: 80,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { gap: Spacing.xs, maxWidth: 300 },
});
