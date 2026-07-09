import React, { useMemo } from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";

const { width: W, height: H } = Dimensions.get("window");

const COLORS = ["#C5E8D8", "#E8D0A0", "#9DD5BF", "#FFD9E2"];

interface Sparkle {
  id: number;
  size: number;
  startX: number;
  drift: number;
  duration: number;
  delay: number;
  color: string;
  maxOpacity: number;
}

function generateSparkles(count: number): Sparkle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 2 + Math.random() * 4,
    startX: Math.random() * W,
    drift: (Math.random() - 0.5) * 60,
    duration: 10000 + Math.random() * 8000,
    delay: Math.random() * 12000,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    maxOpacity: 0.25 + Math.random() * 0.35,
  }));
}

function SparkleItem({ sparkle }: { sparkle: Sparkle }) {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      sparkle.delay,
      withRepeat(
        withTiming(1, { duration: sparkle.duration, easing: Easing.linear }),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const opacity =
      p < 0.1
        ? p * 10 * sparkle.maxOpacity
        : p > 0.9
        ? (1 - p) * 10 * sparkle.maxOpacity
        : sparkle.maxOpacity;

    return {
      opacity,
      transform: [
        { translateY: -p * (H * 1.1) },
        { translateX: p * sparkle.drift },
        { scale: 0.4 + (1 - p) * 0.4 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: sparkle.startX,
          bottom: -20,
          width: sparkle.size,
          height: sparkle.size,
          borderRadius: sparkle.size / 2,
          backgroundColor: sparkle.color,
          shadowColor: sparkle.color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.6,
          shadowRadius: 6,
        },
        style,
      ]}
    />
  );
}

export default function FloatingSparkles({ count = 24 }: { count?: number }) {
  const sparkles = useMemo(() => generateSparkles(count), [count]);

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: "hidden",
      }}
    >
      {sparkles.map((s) => (
        <SparkleItem key={s.id} sparkle={s} />
      ))}
    </View>
  );
}
