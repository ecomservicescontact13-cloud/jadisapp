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

interface SparkleDrop {
  id: number;
  size: number;
  startX: number;
  delay: number;
  duration: number;
  drift: number;
  color: string;
  opacity: number;
  depth: number;
}

const PALETTE = [
  "#9B2335", // rose vif
  "#FF8FAB", // rose hot
  "#FFB7D5", // rose soft
  "#88D8B0", // jade clair
  "#4FAA8A", // jade moyen
  "#2D6A4F", // jade foncé
  "#E8D0A0", // gold doux
];

function generateSparkleRain(count: number): SparkleDrop[] {
  return Array.from({ length: count }, (_, i) => {
    const depth = Math.random();
    return {
      id: i,
      size: 2 + Math.random() * 5 * (0.5 + depth * 0.5),
      startX: Math.random() * W,
      delay: Math.random() * 10000,
      duration: 6000 + Math.random() * 9000,
      drift: (Math.random() - 0.5) * 40,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      opacity: 0.15 + depth * 0.55,
      depth,
    };
  });
}

function SparkleDropItem({ sparkle }: { sparkle: SparkleDrop }) {
  const progress = useSharedValue(0);
  const twinkle = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      sparkle.delay,
      withRepeat(
        withTiming(1, { duration: sparkle.duration, easing: Easing.linear }),
        -1,
        false
      )
    );

    twinkle.value = withDelay(
      sparkle.delay,
      withRepeat(
        withTiming(1, { duration: 1200 + Math.random() * 800, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity:
        p < 0.08
          ? p * 12.5 * sparkle.opacity
          : p > 0.92
          ? (1 - p) * 12.5 * sparkle.opacity
          : sparkle.opacity * (0.6 + twinkle.value * 0.4),
      transform: [
        { translateY: p * (H + 80) },
        { translateX: p * sparkle.drift },
        { rotate: `${p * 180}deg` },
        { scale: 0.6 + twinkle.value * 0.5 },
      ],
    };
  });

  const s = sparkle.size;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: sparkle.startX,
          top: -30,
          width: s,
          height: s,
          backgroundColor: sparkle.color,
          borderRadius: s * 0.2,
          shadowColor: sparkle.color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 8,
        },
        style,
      ]}
    />
  );
}

interface SparkleRainProps {
  count?: number;
}

export default function SparkleRain({ count = 40 }: SparkleRainProps) {
  const sparkles = useMemo(() => generateSparkleRain(count), [count]);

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
        <SparkleDropItem key={s.id} sparkle={s} />
      ))}
    </View>
  );
}
