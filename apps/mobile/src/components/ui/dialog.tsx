import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { create } from 'zustand';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DialogAction = {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
};

type DialogContent = { title: string; message?: string; actions: DialogAction[] };

const useDialogStore = create<{ dialog: DialogContent | null }>(() => ({ dialog: null }));

export function showDialog(title: string, message?: string, actions: DialogAction[] = [{ text: 'OK' }]) {
  useDialogStore.setState({ dialog: { title, message, actions } });
}

const close = () => useDialogStore.setState({ dialog: null });

export function DialogHost() {
  const theme = useTheme();
  const dialog = useDialogStore((s) => s.dialog);

  if (!dialog) return null;

  const cancel = dialog.actions.find((action) => action.style === 'cancel');
  const dismiss = () => {
    close();
    cancel?.onPress?.();
  };
  const run = (action: DialogAction) => {
    close();
    action.onPress?.();
  };
  const stacked = dialog.actions.length > 2;

  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={dismiss}>
      <View style={styles.root}>
        <Pressable
          style={[StyleSheet.absoluteFill, { backgroundColor: theme.overlay }]}
          onPress={dismiss}
          accessibilityLabel="Close dialog"
        />
        <Animated.View
          entering={ZoomIn.duration(180)}
          accessibilityRole="alert"
          style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.text}>
            <AppText variant="heading">{dialog.title}</AppText>
            {dialog.message ? <AppText color="textSecondary">{dialog.message}</AppText> : null}
          </View>
          <View style={stacked ? styles.column : styles.row}>
            {dialog.actions.map((action) => (
              <View key={action.text} style={!stacked && styles.rowItem}>
                <Button
                  title={action.text}
                  variant={
                    action.style === 'cancel' ? 'outline' : action.style === 'destructive' ? 'danger' : 'primary'
                  }
                  onPress={() => run(action)}
                  fullWidth
                />
              </View>
            ))}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  card: {
    width: '100%',
    maxWidth: 380,
    gap: Spacing.xl,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
  },
  text: { gap: Spacing.sm },
  row: { flexDirection: 'row', gap: Spacing.md },
  rowItem: { flex: 1 },
  column: { gap: Spacing.sm },
});
