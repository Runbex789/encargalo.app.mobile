import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Mis Pedidos
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Tus pedidos aparecerán aquí
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 24,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
