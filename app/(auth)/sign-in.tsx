import { router } from "expo-router";
import { Controller } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { HelperText, Text } from "react-native-paper";

import { PasswordInput } from "../../components/ui/PasswordInput";
import { PhoneInput } from "../../components/ui/PhoneInput";
import { ROUTES } from "../../constants/routes";
import { useSignIn } from "../../features/auth/hooks/useSignIn";

export default function SignInScreen() {
  const { form, onSubmit, isLoading, serverError } = useSignIn();
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <Text style={styles.logo}>🛵</Text>

        <Text variant="headlineMedium" style={styles.title}>
          ¡Bienvenido de nuevo!
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Inicia sesión para continuar
        </Text>

        {/* Teléfono */}
        <Controller
          control={control}
          name="phone_number"
          render={({ field: { onChange, value } }) => (
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Número de teléfono</Text>
              <PhoneInput
                value={value}
                onChangeText={onChange}
                error={!!errors.phone_number}
              />
              {errors.phone_number && (
                <HelperText type="error" visible>
                  {errors.phone_number.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Contraseña */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <View style={styles.fieldWrapper}>
              <Text style={styles.label}>Contraseña</Text>
              <PasswordInput
                value={value}
                onChangeText={onChange}
                error={!!errors.password}
              />
              {errors.password && (
                <HelperText type="error" visible>
                  {errors.password.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {serverError && <Text style={styles.serverError}>{serverError}</Text>}

        <TouchableOpacity
          style={[
            styles.primaryButton,
            isLoading && styles.primaryButtonDisabled,
          ]}
          onPress={onSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>Iniciar sesión</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => router.push(ROUTES.REGISTER)}
        >
          <Text style={styles.linkText}>
            ¿No tienes cuenta?{" "}
            <Text style={styles.linkHighlight}>Regístrate</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => router.push(ROUTES.WELCOME)}
        >
          <Text style={styles.linkText}>
            ¿No tienes cuenta? <Text style={styles.linkHighlight}>Test</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    paddingBottom: 24,
  },
  logo: {
    fontSize: 64,
    textAlign: "center",
    marginBottom: 24,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: 32,
  },
  fieldWrapper: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 6,
    fontWeight: "500",
  },
  serverError: {
    color: "#dc2626",
    textAlign: "center",
    marginBottom: 12,
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: "#fc6b2b",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  linkContainer: {
    alignItems: "center",
  },
  linkText: {
    color: "#6b7280",
    fontSize: 14,
  },
  linkHighlight: {
    color: "#fc6b2b",
    fontWeight: "600",
  },
});
