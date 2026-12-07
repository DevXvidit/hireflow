import { router } from 'expo-router';

import { BackButton } from '@/components/ui/back-button';
import { Screen } from '@/components/ui/screen';
import { useAuthStore } from '@/features/auth/store';
import { AvatarPicker } from '@/features/profile/components/avatar-picker';
import { ProfileForm } from '@/features/profile/components/profile-form';
import { useUpdateProfile } from '@/features/profile/hooks';
import type { ProfileFormValues } from '@/features/profile/schemas';
import type { User } from '@/types/user';

export default function EditProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const updateProfile = useUpdateProfile();

  const save = async (values: ProfileFormValues) => {
    const updated = await updateProfile.mutateAsync(values);
    await setUser(updated);
    router.back();
  };

  const onAvatarChange = (updated: User) => void setUser(updated);

  if (!user) return null;

  return (
    <Screen header={<BackButton />} title="Edit profile">
      <AvatarPicker user={user} onChange={onAvatarChange} />
      <ProfileForm defaultValues={{ name: user.name }} email={user.email} onSubmit={save} />
    </Screen>
  );
}
