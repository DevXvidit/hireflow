import * as ImagePicker from 'expo-image-picker';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Icon, Icons } from '@/components/ui/icon';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { showDialog } from '@/components/ui/dialog';
import type { User } from '@/types/user';

import { useRemoveAvatar, useUploadAvatar } from '../hooks';

const SIZE = 96;

type AvatarPickerProps = {
  user: User;
  onChange: (user: User) => void;
};

export function AvatarPicker({ user, onChange }: AvatarPickerProps) {
  const theme = useTheme();
  const upload = useUploadAvatar();
  const remove = useRemoveAvatar();
  const busy = upload.isPending || remove.isPending;

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    const asset = result.canceled ? undefined : result.assets[0];
    if (!asset) return;
    upload.mutate(asset, {
      onSuccess: onChange,
      onError: (error) => showDialog("Couldn't upload photo", error.message),
    });
  };

  const removePhoto = () =>
    remove.mutate(undefined, {
      onSuccess: onChange,
      onError: (error) => showDialog("Couldn't remove photo", error.message),
    });

  const openMenu = () => {
    if (!user.avatarUrl) return void pickPhoto();
    showDialog('Profile photo', undefined, [
      { text: 'Choose new photo', onPress: () => void pickPhoto() },
      { text: 'Remove photo', style: 'destructive', onPress: removePhoto },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={openMenu}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel="Change profile photo">
        <Avatar name={user.name} uri={user.avatarUrl} size={SIZE} />
        {busy && (
          <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
            <ActivityIndicator color={theme.textInverse} />
          </View>
        )}
        <View style={[styles.badge, { backgroundColor: theme.primary, borderColor: theme.background }]}>
          <Icon name={Icons.camera} size={16} color="onPrimary" />
        </View>
      </Pressable>
      <Button title={user.avatarUrl ? 'Change photo' : 'Add photo'} variant="ghost" onPress={openMenu} disabled={busy} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: Spacing.xs },
  overlay: {
    ...StyleSheet.absoluteFill,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: Radius.full,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
