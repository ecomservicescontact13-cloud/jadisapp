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

interface DesertViewProps {
  progress: number;
  unlockedRewards: string[];
  onBack: () => void;
  onProgress: (amount: number) => void;
}

function Sun({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const pulse = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    pulse.value = withRepeat(withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [pulse, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.1 }],
    opacity: 0.7 + pulse.value * 0.15,
  }));

  return (
    <PressableScale onPress={onPress} scale={0.9}>
      <Animated.View
        style={[
          {
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: tokens.colors.gold[400],
            alignItems: "center",
            justifyContent: "center",
            shadowColor: tokens.colors.gold[600],
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.4,
            shadowRadius: 16,
          },
          style,
        ]}
      >
        <Svg width={40} height={40} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="6" fill={tokens.colors.gold[100]} />
        </Svg>
      </Animated.View>
    </PressableScale>
  );
}

function Cactus({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const sway = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    sway.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [sway, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(sway.value - 0.5) * 4}deg` }],
  }));

  return (
    <PressableScale onPress={onPress} scale={0.94}>
      <Animated.View
        style={[
          {
            width: 70,
            height: 110,
            alignItems: "center",
            justifyContent: "flex-end",
          },
          style,
        ]}
      >
        <Svg width={56} height={100} viewBox="0 0 40 80">
          <Path d="M20 80 V20" stroke={tokens.colors.jade[600]} strokeWidth={8} strokeLinecap="round" />
          <Path d="M20 45 Q5 35 5 20" stroke={tokens.colors.jade[600]} strokeWidth={6} strokeLinecap="round" fill="none" />
          <Path d="M20 55 Q35 45 35 30" stroke={tokens.colors.jade[600]} strokeWidth={6} strokeLinecap="round" fill="none" />
        </Svg>
      </Animated.View>
    </PressableScale>
  );
}

function Stone({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  const bounce = useSharedValue(1);

  const handlePress = () => {
    bounce.value = withSpring(0.85, { stiffness: 400, damping: 12 });
    setTimeout(() => {
      bounce.value = withSpring(1, { stiffness: 200, damping: 12 });
    }, 100);
    onPress();
  };

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: bounce.value }],
  }));

  return (
    <PressableScale onPress={handlePress} scale={1}>
      <Animated.View
        style={[
          {
            width: 64,
            height: 44,
            borderRadius: 22,
            backgroundColor: tokens.colors.gold[500],
            opacity: 0.6,
          },
          style,
        ]}
      />
    </PressableScale>
  );
}

export default function DesertView({ progress, unlockedRewards, onBack, onProgress }: DesertViewProps) {
  const { width } = useWindowDimensions();
  const tokens = useTokens();

  return (
    <WorldViewLayout
      worldId="desert"
      progress={progress}
      unlockedRewards={unlockedRewards}
      onBack={onBack}
      onProgress={onProgress}
    >
      <View style={{ flex: 1, position: "relative" }}>
        <View style={{ position: "absolute", top: 24, right: width * 0.08 }}>
          <Sun onPress={() => onProgress(10)} />
        </View>

        <View style={{ position: "absolute", bottom: 24, left: width * 0.12 }}>
          <Cactus onPress={() => onProgress(10)} />
        </View>

        <View style={{ position: "absolute", bottom: 20, right: width * 0.18 }}>
          <Stone onPress={() => onProgress(10)} />
        </View>

        <View
          style={{
            position: "absolute",
            bottom: 12,
            left: 0,
            right: 0,
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: tokens.colors.gold[400],
              height: 10,
              width: "85%",
              borderRadius: tokens.radii.full,
              opacity: 0.25,
            }}
          />
        </View>
      </View>
    </WorldViewLayout>
  );
}
