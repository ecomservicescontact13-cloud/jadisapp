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

interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  blur: number;
}

const DEFAULT_PALETTE = [
  "#88D8B0",
  "#4FAA8A",
  "#9B2335",
  "#FF8FAB",
  "#FFD9E2",
  "#E8D0A0",
];

function generateParticles(count: number, palette: string[]): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const depth = Math.random();
    return {
      id: i,
      size: 3 + Math.random() * 10 * (0.4 + depth * 0.6),
      x: Math.random() * W,
      y: Math.random() * H,
      color: palette[Math.floor(Math.random() * palette.length)],
      opacity: 0.08 + depth * 0.22,
      duration: 15000 + Math.random() * 20000,
      delay: Math.random() * 15000,
      driftX: (Math.random() - 0.5) * 50,
      driftY: (Math.random() - 0.5) * 40,
      blur: 1 + Math.random() * 3,
    };
  });
}

function ParticleItem({ p }: { p: Particle }) {
  const progress = useSharedValue(0);
  const pulse = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      p.delay,
      withRepeat(
        withTiming(1, { duration: p.duration, easing: Easing.linear }),
        -1,
        true
      )
    );
    pulse.value = withDelay(
      p.delay,
      withRepeat(
        withTiming(1, { duration: 3000 + Math.random() * 2000, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const t = progress.value;
    return {
      opacity: p.opacity * (0.5 + pulse.value * 0.5),
      transform: [
        { translateX: t * p.driftX },
        { translateY: t * p.driftY },
        { scale: 0.6 + pulse.value * 0.4 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: p.x,
          top: p.y,
          width: p.size,
          height: p.size,
          borderRadius: p.size / 2,
          backgroundColor: p.color,
          shadowColor: p.color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.5,
          shadowRadius: p.blur * 3,
        },
        style,
      ]}
    />
  );
}

interface AmbientParticlesProps {
  count?: number;
  colors?: string[];
}

export default function AmbientParticles({ count = 36, colors }: AmbientParticlesProps) {
  const palette = colors && colors.length > 0 ? colors : DEFAULT_PALETTE;
  const particles = useMemo(() => generateParticles(count, palette), [count, palette]);

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <ParticleItem key={p.id} p={p} />
      ))}
    </View>
  );
}
