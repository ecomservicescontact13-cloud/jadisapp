import React from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSpring,
  Easing,
} from "react-native-reanimated";
import Svg, { Path, Circle } from "react-native-svg";
import { useTokens } from "../../design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import PressableScale from "../../PressableScale";
import WorldViewLayout from "./WorldViewLayout";

interface GardenViewProps {
  progress: number;
  unlockedRewards: string[];
  onBack: () => void;
  onProgress: (amount: number) => void;
}

function Flower({ color, onPress, delay }: { color: string; onPress: () => void; delay: number }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const bloom = useSharedValue(reducedMotion ? 1 : 0.8);
  const sway = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    bloom.value = withSpring(1, { stiffness: 200, damping: 15 });
    sway.value = withRepeat(
      withTiming(1, { duration: 4500 + delay, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [bloom, sway, reducedMotion, delay]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: bloom.value }, { rotate: `${(sway.value - 0.5) * 8}deg` }],
  }));

  return (
    <PressableScale onPress={onPress} scale={0.92}>
      <Animated.View
        style={[
          {
            width: 60,
            height: 90,
            alignItems: "center",
            justifyContent: "flex-end",
          },
          style,
        ]}
      >
        <Svg width={48} height={80} viewBox="0 0 40 80">
          <Path d="M20 80 V35" stroke={tokens.colors.jade[600]} strokeWidth={3} strokeLinecap="round" />
          <Circle cx="20" cy="25" r="12" fill={color} fillOpacity={0.55} />
          <Circle cx="12" cy="33" r="6" fill={color} fillOpacity={0.35} />
          <Circle cx="28" cy="33" r="6" fill={color} fillOpacity={0.35} />
          <Circle cx="20" cy="15" r="6" fill={color} fillOpacity={0.35} />
        </Svg>
      </Animated.View>
    </PressableScale>
  );
}

function Butterfly({ color, x, y, delay }: { color: string; x: number; y: number; delay: number }) {
  const reducedMotion = useReducedMotion();
  const flight = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    flight.value = withRepeat(
      withTiming(1, { duration: 6000 + delay, easing: Easing.inOut(Easing.sin) }),
      -1,
      false
    );
  }, [flight, reducedMotion, delay]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: Math.sin(flight.value * Math.PI * 2) * 28 },
      { translateY: Math.cos(flight.value * Math.PI * 3) * 14 },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: x,
          top: y,
          width: 28,
          height: 28,
        },
        style,
      ]}
      pointerEvents="none"
    >
      <Svg width={28} height={28} viewBox="0 0 24 24">
        <Path
          d="M12 12 Q6 6 4 10 Q6 14 12 12 Q18 6 20 10 Q18 14 12 12 Z"
          fill={color}
          fillOpacity={0.45}
        />
        <Path d="M12 12 V20" stroke={color} strokeWidth={2} strokeOpacity={0.5} />
      </Svg>
    </Animated.View>
  );
}

function GoldenSeed({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const glow = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    glow.value = withRepeat(withTiming(1, { duration: 2500, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [glow, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + glow.value * 0.12 }],
    shadowRadius: 8 + glow.value * 12,
  }));

  return (
    <PressableScale onPress={onPress} scale={0.88}>
      <Animated.View
        style={[
          {
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: tokens.colors.gold[300],
            alignItems: "center",
            justifyContent: "center",
            shadowColor: tokens.colors.gold[500],
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 12,
          },
          style,
        ]}
      >
        <Svg width={28} height={28} viewBox="0 0 24 24">
          <Path
            d="M12 2C12 2 8 8 8 12a4 4 0 0 0 8 0c0-4-4-10-4-10z"
            fill={tokens.colors.gold[800]}
          />
        </Svg>
      </Animated.View>
    </PressableScale>
  );
}

export default function GardenView({ progress, unlockedRewards, onBack, onProgress }: GardenViewProps) {
  const { width } = useWindowDimensions();
  const tokens = useTokens();

  return (
    <WorldViewLayout
      worldId="garden"
      progress={progress}
      unlockedRewards={unlockedRewards}
      onBack={onBack}
      onProgress={onProgress}
    >
      <View style={{ flex: 1, position: "relative" }}>
        <View style={{ position: "absolute", bottom: 12, left: width * 0.1 }}>
          <Flower color={tokens.colors.rose[500]} delay={0} onPress={() => onProgress(10)} />
        </View>

        <View style={{ position: "absolute", bottom: 16, left: width * 0.4 }}>
          <Flower color={tokens.colors.gold[500]} delay={500} onPress={() => onProgress(10)} />
        </View>

        <View style={{ position: "absolute", bottom: 10, right: width * 0.08 }}>
          <Flower color={tokens.colors.jade[400]} delay={1000} onPress={() => onProgress(10)} />
        </View>

        <View style={{ position: "absolute", top: "40%", left: "50%", marginLeft: -26 }}>
          <GoldenSeed onPress={() => onProgress(10)} />
        </View>

        <Butterfly color={tokens.colors.gold[500]} x={width * 0.2} y={40} delay={0} />
        <Butterfly color={tokens.colors.rose[500]} x={width * 0.65} y={90} delay={1200} />

        <View
          style={{
            position: "absolute",
            bottom: 6,
            left: 0,
            right: 0,
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: tokens.colors.jade[400],
              height: 8,
              width: "85%",
              borderRadius: tokens.radii.full,
              opacity: 0.18,
            }}
          />
        </View>
      </View>
    </WorldViewLayout>
  );
}
