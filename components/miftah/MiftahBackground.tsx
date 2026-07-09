import React, { useMemo } from "react";
import { View, Dimensions } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width: W, height: H } = Dimensions.get("window");

function IslamicStar({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path
        d="M50 0 L58 38 L95 25 L68 52 L100 75 L60 68 L50 100 L40 68 L0 75 L32 52 L5 25 L42 38 Z"
        fill={color}
      />
      <Path
        d="M50 20 L54 42 L76 38 L58 52 L70 72 L50 60 L30 72 L42 52 L24 38 L46 42 Z"
        fill="none"
        stroke={color}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
    </Svg>
  );
}

function generateOrnaments(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 40 + Math.random() * 100,
    x: Math.random() * W,
    y: Math.random() * H,
    opacity: 0.03 + Math.random() * 0.05,
    duration: 15000 + Math.random() * 10000,
    delay: Math.random() * 5000,
    scale: 0.8 + Math.random() * 0.4,
  }));
}

export default function MiftahBackground() {
  const ornaments = useMemo(() => generateOrnaments(8), []);

  const drift = useSharedValue(0);
  const drift2 = useSharedValue(0);

  React.useEffect(() => {
    drift.value = withRepeat(
      withTiming(1, { duration: 20000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    drift2.value = withRepeat(
      withTiming(1, { duration: 26000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const halo1 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift.value - 0.5) * 40 },
      { translateY: (drift.value - 0.5) * 30 },
      { scale: 1 + drift.value * 0.06 },
    ],
  }));

  const halo2 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift2.value - 0.5) * -30 },
      { translateY: (drift2.value - 0.5) * 20 },
      { scale: 1 + drift2.value * 0.05 },
    ],
  }));

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "#F7F4EC",
        overflow: "hidden",
      }}
    >
      {/* Couches chaudes */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#EDE3D3",
          opacity: 0.35,
        }}
      />

      {/* Halo jade */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: -H * 0.25,
            right: -W * 0.4,
            width: W * 1.4,
            height: W * 1.4,
            borderRadius: W * 0.7,
            backgroundColor: "#2C5E4F",
            opacity: 0.08,
          },
          halo1,
        ]}
      />

      {/* Halo or */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: H * 0.15,
            left: -W * 0.35,
            width: W * 1.1,
            height: W * 1.1,
            borderRadius: W * 0.55,
            backgroundColor: "#B0802A",
            opacity: 0.07,
          },
          halo2,
        ]}
      />

      {/* Halo rose subtil */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: -H * 0.2,
            right: -W * 0.2,
            width: W * 1,
            height: W * 1,
            borderRadius: W * 0.5,
            backgroundColor: "#9B2335",
            opacity: 0.05,
          },
          halo1,
        ]}
      />

      {/* Motifs géométriques islamiques subtils */}
      {ornaments.map((ornament) => (
        <View
          key={ornament.id}
          style={{
            position: "absolute",
            left: ornament.x,
            top: ornament.y,
            opacity: ornament.opacity,
            transform: [{ scale: ornament.scale }],
          }}
        >
          <IslamicStar
            size={ornament.size}
            color={ornament.id % 3 === 0 ? "#B0802A" : ornament.id % 3 === 1 ? "#2C5E4F" : "#9B2335"}
          />
        </View>
      ))}

      {/* Dégradé haut pour lisibilité */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: H * 0.35,
          backgroundColor: "#F7F4EC",
          opacity: 0.7,
        }}
      />
    </View>
  );
}
