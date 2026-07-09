import React from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import Svg, { Path, Circle } from "react-native-svg";
import { useTokens } from "../../design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import PressableScale from "../../PressableScale";
import WorldViewLayout from "./WorldViewLayout";

interface OasisViewProps {
  progress: number;
  unlockedRewards: string[];
  onBack: () => void;
  onProgress: (amount: number) => void;
}

function PalmTree({ onPress, side }: { onPress: () => void; side: "left" | "right" }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const sway = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    sway.value = withRepeat(
      withTiming(1, { duration: side === "left" ? 5200 : 6000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [sway, reducedMotion, side]);

  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(sway.value - 0.5) * (side === "left" ? 5 : -4)}deg` }],
  }));

  return (
    <PressableScale onPress={onPress} scale={0.95}>
      <Animated.View
        style={[
          {
            width: 80,
            height: 140,
            alignItems: "center",
            justifyContent: "flex-end",
          },
          style,
        ]}
      >
        <Svg width={64} height={130} viewBox="0 0 50 120">
          <Path d="M25 120 V40" stroke={tokens.colors.jade[700]} strokeWidth={5} strokeLinecap="round" />
          <Path
            d="M25 50 Q10 30 5 10 Q15 28 25 45 Q35 28 45 10 Q40 30 25 50"
            fill={tokens.colors.jade[500]}
            fillOpacity={0.45}
          />
          <Path
            d="M25 75 Q12 60 8 45 Q18 58 25 68 Q32 58 42 45 Q38 60 25 75"
            fill={tokens.colors.jade[500]}
            fillOpacity={0.3}
          />
        </Svg>
      </Animated.View>
    </PressableScale>
  );
}

function Fountain({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const ripple = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    ripple.value = withRepeat(withTiming(1, { duration: 2200, easing: Easing.out(Easing.quad) }), -1, false);
  }, [ripple, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + ripple.value * 0.25 }],
    opacity: 1 - ripple.value * 0.6,
  }));

  return (
    <PressableScale onPress={onPress} scale={0.94}>
      <View style={{ width: 84, height: 84, alignItems: "center", justifyContent: "center" }}>
        <Animated.View
          style={[
            {
              position: "absolute",
              width: 84,
              height: 84,
              borderRadius: 42,
              backgroundColor: tokens.colors.jade[300],
            },
            style,
          ]}
        />
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: tokens.colors.jade[400],
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 2,
            borderColor: tokens.colors.jade[200],
          }}
        >
          <Svg width={28} height={28} viewBox="0 0 24 24">
            <Path
              d="M12 2C12 2 6 10 6 14a6 6 0 0 0 12 0c0-4-6-12-6-12z"
              fill={tokens.colors.jade[100]}
              fillOpacity={0.8}
            />
          </Svg>
        </View>
      </View>
    </PressableScale>
  );
}

function FloatingLeaf({ delay, x, y }: { delay: number; x: number; y: number }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const float = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    float.value = withRepeat(
      withTiming(1, { duration: 4000 + delay, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [float, reducedMotion, delay]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: (float.value - 0.5) * 18 },
      { rotate: `${float.value * 360}deg` },
    ],
    opacity: 0.4 + float.value * 0.3,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: x,
          top: y,
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: tokens.colors.jade[400],
        },
        style,
      ]}
      pointerEvents="none"
    />
  );
}

export default function OasisView({ progress, unlockedRewards, onBack, onProgress }: OasisViewProps) {
  const { width } = useWindowDimensions();
  const tokens = useTokens();

  return (
    <WorldViewLayout
      worldId="oasis"
      progress={progress}
      unlockedRewards={unlockedRewards}
      onBack={onBack}
      onProgress={onProgress}
    >
      <View style={{ flex: 1, position: "relative" }}>
        <View style={{ position: "absolute", bottom: 10, left: width * 0.08 }}>
          <PalmTree onPress={() => onProgress(10)} side="left" />
        </View>

        <View style={{ position: "absolute", bottom: 8, right: width * 0.06 }}>
          <PalmTree onPress={() => onProgress(10)} side="right" />
        </View>

        <View style={{ position: "absolute", top: "40%", left: "50%", marginLeft: -42 }}>
          <Fountain onPress={() => onProgress(10)} />
        </View>

        <FloatingLeaf delay={0} x={width * 0.2} y={40} />
        <FloatingLeaf delay={900} x={width * 0.65} y={80} />
        <FloatingLeaf delay={1800} x={width * 0.4} y={120} />

        <View
          style={{
            position: "absolute",
            bottom: 8,
            left: 0,
            right: 0,
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: tokens.colors.jade[300],
              height: 8,
              width: "80%",
              borderRadius: tokens.radii.full,
              opacity: 0.2,
            }}
          />
        </View>
      </View>
    </WorldViewLayout>
  );
}
