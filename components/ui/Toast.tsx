import { AlertCircle, CheckCircle, Info } from "lucide-react-native";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ToastProps {
  visible: boolean;
  message: string;
  type: "error" | "success" | "info";
  onHide: () => void;
}

interface ToastConfig {
  borderColor: string;
  bg: string;
  Icon: typeof AlertCircle;
}

const CONFIG: Record<ToastProps["type"], ToastConfig> = {
  error: { borderColor: "#ff4d4f", bg: "#fff1f0", Icon: AlertCircle },
  success: { borderColor: "#52c41a", bg: "#f6ffed", Icon: CheckCircle },
  info: { borderColor: "#fc6b2b", bg: "#fff7f0", Icon: Info },
};

export function Toast({ visible, message, type, onHide }: ToastProps) {
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(-20);
  const { borderColor, bg, Icon } = CONFIG[type];

  useEffect(() => {
    if (!visible) return;

    translateY.value = -20;
    opacity.value = 0;

    translateY.value = withTiming(0, { duration: 300 });
    // Fade in → hold → fade out → call onHide
    opacity.value = withSequence(
      withTiming(1, { duration: 300 }),
      withDelay(
        2700,
        withTiming(0, { duration: 250 }, (finished) => {
          if (finished) runOnJS(onHide)();
        }),
      ),
    );
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { top: insets.top + 12, backgroundColor: bg, borderLeftColor: borderColor },
        animatedStyle,
      ]}
    >
      <View style={styles.iconWrapper}>
        <Icon size={18} color={borderColor} />
      </View>
      <Text style={[styles.text, { color: borderColor }]}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 999,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 4,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 10,
  },
  iconWrapper: {
    flexShrink: 0,
  },
  text: {
    fontSize: 14,
    flex: 1,
  },
});
