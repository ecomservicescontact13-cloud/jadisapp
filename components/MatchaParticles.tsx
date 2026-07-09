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
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 1.5 + Math.random() * 3,
    x: Math.random() * W,
    y: Math.random() * H,
    duration: 12000 + Math.random() * 10000,
    delay: Math.random() * 10000,
    drift: (Math.random() - 0.5) * 30,
    opacity: 0.1 + Math.random() * 0.25,
  }));
}

function MatchaParticle({ p }: { p: Particle }) {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withDelay(
      p.delay,
      withRepeat(
        withTiming(1, { duration: p.duration, easing: Easing.linear }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const t = progress.value;
    return {
      opacity: p.opacity * (0.5 + Math.sin(t * Math.PI * 2) * 0.5),
      transform: [
        { translateX: t * p.drift },
        { translateY: t * -20 },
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
          backgroundColor: "#4FAA8A",
        },
        style,
      ]}
    />
  );
}

interface MatchaParticlesProps {
  count?: number;
}

export default function MatchaParticles({ count = 30 }: MatchaParticlesProps) {
  const particles = useMemo(() => generateParticles(count), [count]);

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
        <MatchaParticle key={p.id} p={p} />
      ))}
    </View>
  );
}
