import React from "react";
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

/**
 * MoonlitPond — Reflet de lune dorée sur un étang au bas de l'écran
 *
 * Ajoute de la profondeur nocturne subtile sans distraire.
 */
export default function MoonlitPond() {
  const shimmer = useSharedValue(0);

  React.useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const reflectionStyle = useAnimatedStyle(() => ({
    opacity: 0.4 + shimmer.value * 0.3,
    transform: [{ scaleY: 1 + shimmer.value * 0.08 }],
  }));

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: H * 0.32,
        overflow: "hidden",
      }}
    >
      {/* Hill */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: -W * 0.1,
          right: -W * 0.1,
          height: H * 0.22,
          backgroundColor: "#EDE6D6",
          borderTopLeftRadius: W * 0.35,
          borderTopRightRadius: W * 0.45,
          opacity: 0.5,
        }}
      />

      {/* Pond */}
      <View
        style={{
          position: "absolute",
          bottom: H * 0.02,
          left: W * 0.15,
          width: W * 0.7,
          height: H * 0.12,
          backgroundColor: "rgba(212,165,116,0.12)",
          borderRadius: H * 0.06,
          overflow: "hidden",
        }}
      >
        {/* Moon reflection */}
        <Animated.View
          style={[
            {
              position: "absolute",
              top: "10%",
              left: "50%",
              marginLeft: -16,
              width: 32,
              height: 56,
              backgroundColor: "rgba(245,230,200,0.5)",
              borderRadius: 16,
            },
            reflectionStyle,
          ]}
        />

        {/* Ripples */}
        {[0, 2000, 4000].map((delay, i) => (
          <Ripple key={i} delay={delay} />
        ))}
      </View>
    </View>
  );
}

function Ripple({ delay }: { delay: number }) {
  const scale = useSharedValue(0.3);
  const opacity = useSharedValue(0.5);

  React.useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withTiming(1.3, { duration: 6000, easing: Easing.out(Easing.quad) }),
        -1,
        false
      )
    );
    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(0, { duration: 6000, easing: Easing.out(Easing.quad) }),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          top: "50%",
          left: "50%",
          width: W * 0.8,
          height: W * 0.3,
          marginLeft: -W * 0.4,
          marginTop: -W * 0.15,
          borderWidth: 1,
          borderColor: "rgba(212,165,116,0.2)",
          borderRadius: W * 0.15,
        },
        style,
      ]}
    />
  );
}
