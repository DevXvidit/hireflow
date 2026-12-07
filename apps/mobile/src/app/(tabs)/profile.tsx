import Constants from 'expo-constants';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Icons } from '@/components/ui/icon';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useLogout } from '@/features/auth/hooks';
import { useAuthStore } from '@/features/auth/store';
import { unregisterCurrentPushToken } from '@/features/notifications/hooks';
import { showDialog } from '@/components/ui/dialog';
import { useTheme } from '@/hooks/use-theme';

export default function ProfileScreen() {
  const theme = useTheme();
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const isRecruiter = user?.role === 'recruiter';

  const confirmLogout = () =>
    showDialog('Log out?', 'You will need to log in again to use the app.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => void unregisterCurrentPushToken().then(logout),
      },
    ]);

  const hero = (
    <View style={styles.hero}>
      <View style={[styles.avatarRing, { borderColor: theme.accent }]}>
        <Avatar name={user?.name ?? ''} uri={user?.avatarUrl} size={88} />
      </View>
      <View style={styles.identity}>
        <AppText variant="title" color="onHero" align="center">
          {user?.name}
        </AppText>
        <AppText color="onHeroMuted" align="center">
          {user?.email}
        </AppText>
      </View>
      <View style={[styles.badge, { backgroundColor: theme.accent }]}>
        <AppText variant="small" color="onAccent">
          {isRecruiter ? 'Recruiter' : 'Candidate'}
        </AppText>
      </View>
    </View>
  );

  return (
    <Screen withTabBar hero={hero}>
      <View style={[styles.group, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <ListRow icon={Icons.edit} title="Edit profile" onPress={() => router.push('/edit-profile')} />
        {isRecruiter ? (
          <ListRow icon={Icons.add} title="Post a job" onPress={() => router.push('/jobs/new')} />
        ) : (
          <ListRow icon={Icons.bookmark} title="Saved jobs" onPress={() => router.navigate('/saved')} />
        )}
      </View>

      <View style={[styles.group, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <ListRow icon={Icons.logout} title="Log out" onPress={confirmLogout} destructive />
      </View>

      <AppText variant="caption" color="textSecondary" align="center">
        HireFlow {Constants.expoConfig?.version ?? ''}
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: Spacing.md, paddingTop: Spacing.sm },
  avatarRing: { padding: 3, borderWidth: 2, borderRadius: Radius.full },
  identity: { gap: 2 },
  badge: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: Radius.full },
  group: { borderRadius: Radius.lg, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
});
