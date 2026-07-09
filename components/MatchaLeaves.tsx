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
import Svg, { Path } from "react-native-svg";

const { width: W, height: H } = Dimensions.get("window");

interface Leaf {
  id: number;
  size: number;
  x: number;
  y: number;
  rotation: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  opacity: number;
  color: string;
}

const COLORS = [
  "#88D8B0",
  "#72C0A3",
  "#5AAA8A",
  "#4FAA8A",
  "#9DD5BF",
];

function generateLeaves(count: number): Leaf[] {
  return Array.from({ length: count }, (_, i) => {
    const depth = Math.random();
    return {
      id: i,
      size: 18 + Math.random() * 28 * (0.5 + depth * 0.5),
      x: Math.random() * W,
      y: Math.random() * H,
      rotation: Math.random() * 360,
      duration: 18000 + Math.random() * 14000,
      delay: Math.random() * 12000,
      driftX: (Math.random() - 0.5) * 40,
      driftY: (Math.random() - 0.5) * 30,
      opacity: 0.06 + depth * 0.16,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  });
}

function LeafShape({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path
        d="M16 2C8 2 2 10 2 18C2 26 10 30 16 30C22 30 30 26 30 18C30 10 24 2 16 2Z"
        fill={color}
        opacity={0.85}
      />
      <Path
        d="M16 2C16 2 16 30 16 30"
        stroke="rgba(27,67,50,0.15)"
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <Path
        d="M16 10C12 12 8 16 6 20M16 14C19 16 22 19 24 23"
        stroke="rgba(27,67,50,0.1)"
        strokeWidth={0.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function FloatingLeaf({ leaf }: { leaf: Leaf }) {
  const progress = useSharedValue(0);
  const sway = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      leaf.delay,
      withRepeat(
        withTiming(1, { duration: leaf.duration, easing: Easing.linear }),
        -1,
        true
      )
    );
    sway.value = withDelay(
      leaf.delay,
      withRepeat(
        withTiming(1, { duration: leaf.duration * 0.6, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const s = sway.value;
    return {
      opacity: leaf.opacity * (0.7 + s * 0.3),
      transform: [
        { translateX: p * leaf.driftX + (s - 0.5) * 15 },
        { translateY: p * leaf.driftY + (s - 0.5) * 10 },
        { rotate: `${leaf.rotation + s * 20}deg` },
        { scale: 0.9 + s * 0.15 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: leaf.x,
          top: leaf.y,
        },
        style,
      ]}
    >
      <LeafShape size={leaf.size} color={leaf.color} />
    </Animated.View>
  );
}

interface MatchaLeavesProps {
  count?: number;
}

export default function MatchaLeaves({ count = 16 }: MatchaLeavesProps) {
  const leaves = useMemo(() => generateLeaves(count), [count]);

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: "hidden",
      }}
    >
      {leaves.map((leaf) => (
        <FloatingLeaf key={leaf.id} leaf={leaf} />
      ))}
    </View>
  );
}
