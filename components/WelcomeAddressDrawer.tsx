import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  onClose: () => void;
}

export function WelcomeAddressDrawer({ onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.overlay}>
      <Pressable
        style={[styles.closeButton, { top: insets.top + 12 }]}
        onPress={onClose}
      >
        <Ionicons name="close" size={24} color="#111827" />
      </Pressable>
      <View style={styles.content}>
        <Text style={styles.text}>Direcciones guardadas</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    backgroundColor: '#FFFFFF',
  },
  closeButton: {
    position: 'absolute',
    right: 16,
    padding: 8,
    zIndex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
});
