import { ChevronLeft, Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { router } from "expo-router";
import { Toast } from "../../components/ui/Toast";
import { useSignIn } from "../../features/auth/hooks/useSignIn";

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const {
    step,
    setStep,
    phone,
    isLoading,
    toastMessage,
    clearToast,
    submitPhone,
    submitPassword,
  } = useSignIn();

  const [phoneInput, setPhoneInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const headerTitle =
    step === 1 ? "Ingresa tu número de celular" : "Ingresa tu contraseña";

  function handleBack() {
    if (step === 2) {
      setStep(1);
      return;
    }
    router.replace("/(auth)");
  }

  const phoneReady = phoneInput.replace(/\s/g, "").length >= 10;
  const passwordReady = passwordInput.length >= 6;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={handleBack} activeOpacity={0.7}>
          <ChevronLeft size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{headerTitle}</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {step === 1 ? (
          <>
            <Text style={styles.subtitle}>
              Usaremos este número para identificarte
            </Text>

            <View style={styles.phoneRow}>
              <View style={styles.prefix}>
                <Text style={styles.prefixText}>+57 🇨🇴</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                value={phoneInput}
                onChangeText={setPhoneInput}
                keyboardType="phone-pad"
                placeholder="300 000 0000"
                placeholderTextColor="#ccc"
                autoFocus
              />
            </View>

            <TouchableOpacity
              style={[styles.button, !phoneReady && styles.buttonDisabled]}
              onPress={() => submitPhone(phoneInput)}
              disabled={!phoneReady}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Continuar</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.subtitle}>
              Ingresa tu contraseña para continuar
            </Text>

            <Text style={styles.phoneDisplay}>+57 {phone}</Text>

            <View style={styles.passwordRow}>
              <TextInput
                style={styles.passwordInput}
                value={passwordInput}
                onChangeText={setPasswordInput}
                secureTextEntry={!showPassword}
                placeholder="••••••••"
                placeholderTextColor="#ccc"
                autoFocus
              />
              <TouchableOpacity
                onPress={() => setShowPassword((v) => !v)}
                activeOpacity={0.7}
              >
                {showPassword ? (
                  <EyeOff size={22} color="#888" />
                ) : (
                  <Eye size={22} color="#888" />
                )}
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.button,
                (!passwordReady || isLoading) && styles.buttonDisabled,
              ]}
              onPress={() => submitPassword(passwordInput)}
              disabled={!passwordReady || isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Continuar</Text>
              )}
            </TouchableOpacity>
          </>
        )}
      </View>

      <Toast
        visible={toastMessage !== null}
        message={toastMessage ?? ""}
        type="error"
        onHide={clearToast}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginLeft: 12,
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginBottom: 40,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  prefix: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 16,
    marginRight: 12,
  },
  prefixText: {
    fontSize: 16,
    color: "#1a1a1a",
  },
  phoneInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
    borderBottomWidth: 2,
    borderBottomColor: "#fc6b2b",
    paddingBottom: 8,
  },
  phoneDisplay: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 32,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#fc6b2b",
    paddingBottom: 8,
  },
  passwordInput: {
    flex: 1,
    fontSize: 24,
    color: "#1a1a1a",
  },
  button: {
    backgroundColor: "#fc6b2b",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 32,
    width: "100%",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
