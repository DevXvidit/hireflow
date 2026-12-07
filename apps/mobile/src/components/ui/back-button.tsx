import { router } from 'expo-router';

import { Icons } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';

export function BackButton() {
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return <IconButton icon={Icons.back} accessibilityLabel="Go back" onPress={goBack} filled />;
}
