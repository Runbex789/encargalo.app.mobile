import { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

export function WelcomeIllustration() {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) });
    scale.value = withSequence(
      withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) }),
      // Breathing loop: 1 → 1.04 → 1 every 3s
      withRepeat(
        withSequence(
          withTiming(1.04, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        false,
      ),
    );
  }, [opacity, scale]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animStyle}>
      <Svg width={200} height={180} viewBox="0 0 200 180">
        {/* Bag body */}
        <Rect
          x={55}
          y={70}
          width={90}
          height={80}
          rx={14}
          ry={14}
          fill="white"
        />
        {/* Bag handle */}
        <Path
          d="M80 70 Q80 45 100 45 Q120 45 120 70"
          stroke="white"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
        {/* Bag label band */}
        <Rect
          x={55}
          y={100}
          width={90}
          height={16}
          fill="rgba(255,255,255,0.4)"
        />
        {/* Bag dots decoration */}
        <Circle cx={85} cy={122} r={4} fill="rgba(255,255,255,0.5)" />
        <Circle cx={100} cy={122} r={4} fill="rgba(255,255,255,0.5)" />
        <Circle cx={115} cy={122} r={4} fill="rgba(255,255,255,0.5)" />

        {/* Steam line 1 */}
        <Path
          d="M85 65 Q88 57 85 49"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        {/* Steam line 2 */}
        <Path
          d="M100 60 Q103 50 100 40"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        {/* Steam line 3 */}
        <Path
          d="M115 65 Q118 57 115 49"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />

        {/* Star top-left */}
        <Path
          d="M32 55 L34 50 L36 55 L41 55 L37 58 L39 63 L34 60 L29 63 L31 58 L27 55 Z"
          fill="rgba(255,255,255,0.5)"
        />
        {/* Star top-right */}
        <Path
          d="M158 40 L160 35 L162 40 L167 40 L163 43 L165 48 L160 45 L155 48 L157 43 L153 40 Z"
          fill="rgba(255,255,255,0.4)"
        />
        {/* Small star bottom-left */}
        <Circle cx={38} cy={130} r={4} fill="rgba(255,255,255,0.35)" />
        {/* Small star bottom-right */}
        <Ellipse cx={165} cy={115} rx={5} ry={5} fill="rgba(255,255,255,0.3)" />

        {/* Wheels */}
        <Circle cx={72} cy={155} r={10} fill="rgba(255,255,255,0.6)" />
        <Circle cx={128} cy={155} r={10} fill="rgba(255,255,255,0.6)" />
        {/* Bike body connector */}
        <Rect
          x={72}
          y={150}
          width={56}
          height={5}
          rx={2}
          fill="rgba(255,255,255,0.4)"
        />
      </Svg>
    </Animated.View>
  );
}
