import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Button, Snackbar, Text } from "react-native-paper";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useLocationPermission } from "../hooks/useLocationPermission";

interface LocationEmptyStateProps {
  onPermissionGranted: () => void;
}

export function LocationEmptyState({
  onPermissionGranted,
}: LocationEmptyStateProps) {
  const {
    canAskAgain,
    snackbarVisible,
    onDismissSnackbar,
    handleLocationButton,
  } = useLocationPermission(onPermissionGranted);

  return (
    <View style={styles.container}>
      <Animated.View
        entering={FadeInDown.duration(400)}
        style={styles.illustrationContainer}
      >
        <MaterialCommunityIcons
          name="map-marker-off-outline"
          size={80}
          color="#fc6b2b"
        />
      </Animated.View>

      <Animated.View
        entering={FadeIn.duration(400).delay(150)}
        style={styles.textContainer}
      >
        <Text style={styles.title}>Sin ubicación activa</Text>
        <Text style={styles.subtitle}>
          Necesitamos acceso a tu ubicación para mostrarte las tiendas más
          cercanas a ti.
        </Text>
      </Animated.View>

      <Animated.View entering={FadeIn.duration(400).delay(300)}>
        <Button
          mode="contained"
          onPress={handleLocationButton}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          {canAskAgain ? "Activar ubicación" : "Abrir Configuración"}
        </Button>
      </Animated.View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={onDismissSnackbar}
        duration={4000}
        action={{ label: "OK", onPress: onDismissSnackbar }}
      >
        Para continuar, ve a Configuración y activa el permiso de ubicación.
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingBottom: 48,
  },
  illustrationContainer: {
    marginBottom: 24,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#fc6b2b",
    borderRadius: 12,
  },
  buttonContent: {
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  buttonLabel: {
    color: "#FFFFFF",
  },
});
