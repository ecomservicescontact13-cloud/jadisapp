import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

function FloatingOrb({
  size,
  color,
  initialX,
  initialY,
  duration,
  delay,
}: {
  size: number;
  color: string;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}) {
  const floatX = useSharedValue(0);
  const floatY = useSharedValue(0);
  const pulse = useSharedValue(0.2);

  React.useEffect(() => {
    floatX.value = withRepeat(
      withTiming(20, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    floatY.value = withRepeat(
      withTiming(-15, { duration: duration * 1.3, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    pulse.value = withRepeat(
      withTiming(0.35, { duration: duration * 0.8, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: floatX.value }, { translateY: floatY.value }],
    opacity: pulse.value,
  }));

  return (
    <Animated.View
      className="absolute rounded-full"
      style={[
        {
          width: size,
          height: size,
          left: initialX,
          top: initialY,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

export default function JadeBackground() {
  return (
    <View
      className="absolute inset-0"
      style={{
        backgroundColor: "#FDF8F0",
      }}
    >
      {/* Warm base gradient */}
      <View
        className="absolute inset-0"
        style={{
          backgroundColor: "#F5F0E6",
          opacity: 0.6,
        }}
      />

      {/* Floating orbs — smaller, more subtle, organic */}
      <FloatingOrb
        size={SCREEN_W * 0.5}
        color="#E8F5EE"
        initialX={SCREEN_W * 0.55}
        initialY={SCREEN_H * 0.05}
        duration={18000}
        delay={0}
      />
      <FloatingOrb
        size={SCREEN_W * 0.35}
        color="#FFD9E2"
        initialX={SCREEN_W * -0.05}
        initialY={SCREEN_H * 0.25}
        duration={22000}
        delay={2000}
      />
      <FloatingOrb
        size={SCREEN_W * 0.3}
        color="#F5E6C8"
        initialX={SCREEN_W * 0.65}
        initialY={SCREEN_H * 0.55}
        duration={20000}
        delay={4000}
      />
      <FloatingOrb
        size={SCREEN_W * 0.25}
        color="#C5E8D8"
        initialX={SCREEN_W * 0.15}
        initialY={SCREEN_H * 0.75}
        duration={16000}
        delay={1000}
      />
      <FloatingOrb
        size={SCREEN_W * 0.2}
        color="#E8F5EE"
        initialX={SCREEN_W * 0.7}
        initialY={SCREEN_H * 0.85}
        duration={24000}
        delay={3000}
      />

      {/* Organic top curve — subtle landscape */}
      <View
        className="absolute"
        style={{
          top: 0,
          left: 0,
          right: 0,
          height: SCREEN_H * 0.25,
          backgroundColor: "#F5F0E6",
          opacity: 0.3,
          borderBottomLeftRadius: SCREEN_W * 0.5,
          borderBottomRightRadius: SCREEN_W * 0.3,
        }}
      />

      {/* Bottom organic hill */}
      <View
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: SCREEN_H * 0.12,
          backgroundColor: "#EDE6D6",
          borderTopLeftRadius: SCREEN_W * 0.4,
          borderTopRightRadius: SCREEN_W * 0.5,
          opacity: 0.4,
        }}
      />
    </View>
  );
}
