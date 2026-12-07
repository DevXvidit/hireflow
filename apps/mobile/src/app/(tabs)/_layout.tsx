import { Tabs, type BottomTabBarButtonProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icons, type IconName } from '@/components/ui/icon';
import { TabIcon } from '@/components/ui/tab-icon';
import { TabBarHeight, Typography } from '@/constants/theme';
import { useRefreshMe } from '@/features/auth/hooks';
import { useTheme } from '@/hooks/use-theme';

const tabIcon = (name: IconName) =>
  function TabBarIcon({ focused }: { focused: boolean }) {
    return <TabIcon name={name} focused={focused} />;
  };

function TabBarButton({
  children,
  style,
  onPress,
  onLongPress,
  testID,
  'aria-label': label,
  'aria-selected': selected,
}: BottomTabBarButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      testID={testID}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: selected ?? false }}
      style={style}>
      {children}
    </Pressable>
  );
}

export default function TabsLayout() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  useRefreshMe();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'shift',
        tabBarButton: TabBarButton,
        tabBarIconStyle: styles.icon,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarLabelStyle: styles.label,
        tabBarStyle: {
          height: TabBarHeight + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 4,
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          elevation: 0,
        },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon(Icons.home) }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarIcon: tabIcon(Icons.bookmark) }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tabIcon(Icons.profile) }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  label: { ...Typography.small, marginTop: 2 },
  icon: { width: 56, height: 30 },
});
