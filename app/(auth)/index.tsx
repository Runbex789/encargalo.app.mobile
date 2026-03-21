import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ROUTES } from "../../constants/routes";

const ImagotipoEncargalo =
  require("../../assets/images/ImagotipoEncargalo.png") as number;

const ANIMATION_DURATION = 600;
const EASING = Easing.out(Easing.cubic);

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  const topOpacity = useSharedValue(0);
  const topTranslateY = useSharedValue(-30);
  const cardTranslateY = useSharedValue(80);
  const cardOpacity = useSharedValue(0);

  topOpacity.value = withTiming(1, {
    duration: ANIMATION_DURATION,
    easing: EASING,
  });
  topTranslateY.value = withTiming(0, {
    duration: ANIMATION_DURATION,
    easing: EASING,
  });
  cardTranslateY.value = withDelay(
    200,
    withTiming(0, { duration: ANIMATION_DURATION, easing: EASING }),
  );
  cardOpacity.value = withDelay(
    200,
    withTiming(1, { duration: ANIMATION_DURATION, easing: EASING }),
  );

  const topStyle = useAnimatedStyle(() => ({
    opacity: topOpacity.value,
    transform: [{ translateY: topTranslateY.value }],
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  return (
    <LinearGradient
      colors={["#fc6b2b", "#ff8c00", "#e8450a"]}
      style={styles.container}
    >
      <Animated.View style={[styles.top, topStyle]}>
        <View style={styles.imagotipoContainer}>
          <Image
            source={ImagotipoEncargalo}
            style={styles.imagotipo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>{"Bienvenido a\nEncárgalo"}</Text>
        <Text style={styles.subtitle}>
          {"Pide lo que quieras, Cuando quieras"}
        </Text>
      </Animated.View>

      <Animated.View
        style={[styles.card, { paddingBottom: insets.bottom + 24 }, cardStyle]}
      >
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push(ROUTES.SIGN_IN)}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Continuar</Text>
        </TouchableOpacity>

        <View style={styles.gap} />

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push(ROUTES.REGISTER)}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryButtonText}>Crear cuenta</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          Al continuar aceptas nuestros Términos y Condiciones
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  top: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  imagotipoContainer: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    width: 300,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 12,
    elevation: 6,
  },
  imagotipo: {
    width: 260,
    height: 130,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 17,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    marginTop: 8,
  },
  card: {
    backgroundColor: "rgba(0,0,0,0.15)",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  primaryButton: {
    backgroundColor: "#fff",
    borderRadius: 50,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#fc6b2b",
    fontSize: 16,
    fontWeight: "bold",
  },
  gap: {
    height: 12,
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 50,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  terms: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
  },
});
