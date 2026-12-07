import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';

type LogoProps = {
  size?: number;
  withName?: boolean;
  inverse?: boolean;
};

export function Logo({ size = 36, withName = true, inverse = false }: LogoProps) {
  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="HireFlow">
      <Image
        source={require('../../../assets/images/logo-mark.png')}
        style={{ width: size, height: size, borderRadius: size * Radius.sm / 32 }}
        contentFit="contain"
      />
      {withName && (
        <AppText variant="heading" color={inverse ? 'onHero' : 'text'}>
          HireFlow
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
});
