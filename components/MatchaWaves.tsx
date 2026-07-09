import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

const { width: W, height: H } = Dimensions.get("window");

interface WaveProps {
  color: string;
  opacity: number;
  speed: number;
  amplitude: number;
  yOffset: number;
  phase: number;
}

function Wave({ color, opacity, speed, amplitude, yOffset, phase }: WaveProps) {
  const shift = useSharedValue(0);

  React.useEffect(() => {
    shift.value = withRepeat(
      withTiming(1, { duration: speed, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: shift.value * -W * 0.3 }],
  }));

  const wavePath = `
    M0,${H * yOffset}
    C${W * 0.2},${H * yOffset - amplitude} ${W * 0.35},${H * yOffset + amplitude} ${W * 0.5},${H * yOffset}
    C${W * 0.65},${H * yOffset - amplitude} ${W * 0.8},${H * yOffset + amplitude} ${W},${H * yOffset}
    L${W},${H}
    L0,${H}
    Z
  `;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          bottom: 0,
          left: 0,
          width: W * 1.6,
          height: H * 0.4,
          opacity,
        },
        style,
      ]}
    >
      <Svg width={W * 1.6} height={H * 0.4} viewBox={`0 0 ${W * 1.6} ${H * 0.4}`} preserveAspectRatio="none">
        <Path d={wavePath} fill={color} />
      </Svg>
    </Animated.View>
  );
}

export default function MatchaWaves() {
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: H * 0.35,
        overflow: "hidden",
      }}
    >
      <Wave
        color="#E8F5EE"
        opacity={0.5}
        speed={22000}
        amplitude={25}
        yOffset={0.45}
        phase={0}
      />
      <Wave
        color="#C5E8D8"
        opacity={0.35}
        speed={18000}
        amplitude={18}
        yOffset={0.55}
        phase={1}
      />
      <Wave
        color="#FFD9E2"
        opacity={0.15}
        speed={25000}
        amplitude={22}
        yOffset={0.65}
        phase={2}
      />
    </View>
  );
}
