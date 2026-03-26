import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";

import { useLogout } from "../../features/auth/hooks/useLogout";

export default function HomeScreen() {
  const { handleLogout, isLoading } = useLogout();

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        🏠 Inicio
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Próximamente...
      </Text>
      <Button
        mode="outlined"
        onPress={handleLogout}
        disabled={isLoading}
        style={styles.button}
        textColor="#fc6b2b"
      >
        Cerrar sesión
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: 32,
  },
  button: {
    borderColor: "#fc6b2b",
  },
});
