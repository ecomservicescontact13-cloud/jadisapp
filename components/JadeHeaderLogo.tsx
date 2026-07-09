import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import Svg, {
  Path,
  Ellipse,
  RadialGradient,
  Stop,
  Defs,
} from "react-native-svg";

interface JadeHeaderLogoProps {
  size?: number;
}

export default function JadeHeaderLogo({ size = 56 }: JadeHeaderLogoProps) {
  const breathe = useSharedValue(0);
  const rotate = useSharedValue(0);

  React.useEffect(() => {
    breathe.value = withRepeat(
      withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    rotate.value = withRepeat(
      withTiming(1, { duration: 12000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + breathe.value * 0.08 }],
    opacity: 0.25 + breathe.value * 0.12,
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value * 360}deg` }],
    opacity: 0.35,
  }));

  const s = size;
  const stoneSize = s * 0.5;

  return (
    <View
      style={{
        width: s,
        height: s,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Outer glow */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: s * 0.95,
            height: s * 0.95,
            borderRadius: s * 0.48,
            backgroundColor: "rgba(136, 216, 176, 0.22)",
          },
          haloStyle,
        ]}
      />

      {/* Rotating subtle ring */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: s * 0.85,
            height: s * 0.85,
            borderRadius: s * 0.425,
            borderWidth: 1.2,
            borderColor: "rgba(255, 105, 180, 0.14)",
          },
          ringStyle,
        ]}
      />

      {/* Main glass badge */}
      <View
        style={{
          position: "absolute",
          width: s * 0.8,
          height: s * 0.8,
          borderRadius: s * 0.4,
          backgroundColor: "rgba(255, 253, 249, 0.6)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.55)",
          shadowColor: "#1B4332",
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          elevation: 4,
        }}
      />

      {/* Inner warm pad */}
      <View
        style={{
          position: "absolute",
          width: s * 0.58,
          height: s * 0.58,
          borderRadius: s * 0.29,
          backgroundColor: "rgba(255, 244, 238, 0.9)",
        }}
      />

      {/* Jade stone */}
      <Svg
        viewBox="0 0 200 170"
        width={stoneSize}
        height={stoneSize * 0.85}
        style={{
          shadowColor: "#1B4332",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.14,
          shadowRadius: 7,
        }}
      >
        <Defs>
          <RadialGradient id="logoBody" cx="35%" cy="30%" r="75%">
            <Stop offset="0%" stopColor="#B7F0DB" />
            <Stop offset="45%" stopColor="#88D8B0" />
            <Stop offset="100%" stopColor="#2D6A4F" />
          </RadialGradient>
          <RadialGradient id="logoShine" cx="40%" cy="25%" r="60%">
            <Stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
            <Stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </RadialGradient>
        </Defs>

        <Path
          d="M100 155c-45 0-82-28-82-65 0-25 20-50 48-58 10-3 21-5 34-5s24 2 34 5c28 8 48 33 48 58 0 37-37 65-82 65z"
          fill="url(#logoBody)"
        />
        <Ellipse
          cx={75}
          cy={55}
          rx={35}
          ry={22}
          fill="url(#logoShine)"
          transform="rotate(-20 75 55)"
        />
        <Ellipse
          cx={130}
          cy={105}
          rx={18}
          ry={10}
          fill="rgba(255,255,255,0.2)"
          transform="rotate(15 130 105)"
        />
        <Path
          d="M100 28c-8-12-6-24 0-28 6 4 8 16 0 28z"
          fill="#2D6A4F"
        />
      </Svg>
    </View>
  );
}
