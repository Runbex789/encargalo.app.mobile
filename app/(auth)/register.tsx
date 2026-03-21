import { Check, ChevronLeft, Eye, EyeOff } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Text } from "react-native-paper";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { router } from "expo-router";
import { Toast } from "../../components/ui/Toast";
import { useRegister } from "../../features/auth/hooks/useRegister";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface ProgressDotProps {
  active: boolean;
}

function ProgressDot({ active }: ProgressDotProps) {
  const dotWidth = useSharedValue(active ? 20 : 8);

  useEffect(() => {
    dotWidth.value = withTiming(active ? 20 : 8, { duration: 300 });
  }, [active]);

  const animStyle = useAnimatedStyle(() => ({ width: dotWidth.value }));

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: active ? "#fc6b2b" : "#e0e0e0" },
        animStyle,
      ]}
    />
  );
}

function SuccessView() {
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 8, stiffness: 150 });
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.successContainer}>
      <Animated.View style={[styles.successCircle, circleStyle]}>
        <Check size={40} color="#fff" />
      </Animated.View>
      <Text style={styles.successTitle}>¡Cuenta creada!</Text>
      <Text style={styles.successSubtitle}>Bienvenido a Encárgalo</Text>
    </View>
  );
}

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const {
    step,
    direction,
    isLoading,
    isSuccess,
    toastMessage,
    clearToast,
    nextStep,
    prevStep,
    submitRegister,
  } = useRegister();

  const [nameInput, setNameInput] = useState("");
  const [surNameInput, setSurNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const slideX = useSharedValue(0);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const offset = direction === "forward" ? SCREEN_WIDTH : -SCREEN_WIDTH;
    slideX.value = offset;
    slideX.value = withTiming(0, {
      duration: 350,
      easing: Easing.out(Easing.cubic),
    });
  }, [step]);

  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: slideX.value }],
  }));

  function handleBack() {
    if (step === 1) {
      router.replace("/(auth)");
    } else {
      prevStep();
    }
  }

  function handleContinue() {
    if (step === 1) nextStep(nameInput);
    else if (step === 2) nextStep(surNameInput);
    else if (step === 3) nextStep(phoneInput);
    else submitRegister(passwordInput);
  }

  const continueDisabled =
    step === 1
      ? nameInput.trim().length < 2
      : step === 2
        ? surNameInput.trim().length < 2
        : step === 3
          ? phoneInput.replace(/\s/g, "").length < 10
          : passwordInput.length < 8 || isLoading;

  if (isSuccess) {
    return (
      <View style={styles.container}>
        <SuccessView />
      </View>
    );
  }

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
      </View>

      {/* Progress dots */}
      <View style={styles.dotsRow}>
        {[1, 2, 3, 4].map((i) => (
          <ProgressDot key={i} active={i === step} />
        ))}
      </View>

      {/* Slide container */}
      <View style={styles.slideContainer}>
        <Animated.View style={[styles.slideContent, slideStyle]}>
          {step === 1 && (
            <View style={styles.stepContent}>
              <Text style={styles.bigTitle}>{"¡Hola!\n¿Cuál es tu nombre?"}</Text>
              <TextInput
                style={styles.bigInput}
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Tu nombre"
                placeholderTextColor="#d0d0d0"
                autoFocus
                autoCapitalize="words"
              />
              <TouchableOpacity
                style={[styles.button, continueDisabled && styles.buttonDisabled]}
                onPress={handleContinue}
                disabled={continueDisabled}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Continuar</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 2 && (
            <View style={styles.stepContent}>
              <Text style={styles.bigTitle}>¿Cuál es tu apellido?</Text>
              <TextInput
                style={styles.bigInput}
                value={surNameInput}
                onChangeText={setSurNameInput}
                placeholder="Tu apellido"
                placeholderTextColor="#d0d0d0"
                autoFocus
                autoCapitalize="words"
              />
              <TouchableOpacity
                style={[styles.button, continueDisabled && styles.buttonDisabled]}
                onPress={handleContinue}
                disabled={continueDisabled}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Continuar</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 3 && (
            <View style={styles.stepContent}>
              <Text style={styles.bigTitle}>¿Cuál es tu número?</Text>
              <View style={styles.phoneRow}>
                <View style={styles.prefix}>
                  <Text style={styles.prefixText}>🇨🇴 +57</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  value={phoneInput}
                  onChangeText={setPhoneInput}
                  keyboardType="phone-pad"
                  placeholder="300 000 0000"
                  placeholderTextColor="#d0d0d0"
                  autoFocus
                />
              </View>
              <TouchableOpacity
                style={[styles.button, continueDisabled && styles.buttonDisabled]}
                onPress={handleContinue}
                disabled={continueDisabled}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Continuar</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 4 && (
            <View style={styles.stepContent}>
              <Text style={styles.bigTitle}>Crea tu contraseña</Text>
              <Text style={styles.stepSubtitle}>
                Mínimo 8 caracteres y al menos 1 mayúscula
              </Text>
              <View style={styles.passwordRow}>
                <TextInput
                  style={styles.passwordInput}
                  value={passwordInput}
                  onChangeText={setPasswordInput}
                  secureTextEntry={!showPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#d0d0d0"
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
                style={[styles.button, continueDisabled && styles.buttonDisabled]}
                onPress={handleContinue}
                disabled={continueDisabled}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Continuar</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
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
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginBottom: 40,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  slideContainer: {
    flex: 1,
    overflow: "hidden",
  },
  slideContent: {
    flex: 1,
  },
  stepContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  bigTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a1a",
    lineHeight: 42,
    marginBottom: 32,
  },
  bigInput: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a1a",
    borderBottomWidth: 2,
    borderBottomColor: "#fc6b2b",
    paddingBottom: 8,
  },
  stepSubtitle: {
    fontSize: 14,
    color: "#888",
    marginBottom: 24,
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
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#fc6b2b",
    paddingBottom: 8,
  },
  passwordInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  button: {
    backgroundColor: "#fc6b2b",
    borderRadius: 50,
    height: 54,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#52c41a",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: "#888",
  },
});
