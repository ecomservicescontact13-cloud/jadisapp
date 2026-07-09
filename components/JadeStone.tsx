import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from "react-native-reanimated";

interface JadeStoneProps {
  size?: number;
  state?: "peaceful" | "active" | "glowing" | "heavy" | "dormant";
}

/**
 * JadeStone — La pierre de jade exacte de la référence
 * 
 * Forme: ovale arrondie, pas trop ronde
 * Reflet: ovale blanc/vert très clair en haut à gauche
 * Feuille: petite, vert foncé, en haut-centre
 * Pas de traits humains
 */
export default function JadeStone({ size = 120, state = "peaceful" }: JadeStoneProps) {
  const breathe = useSharedValue(1);
  const float = useSharedValue(0);
  const shimmer = useSharedValue(0);
  const glow = useSharedValue(0.2);
  const halo = useSharedValue(0);
  const halo2 = useSharedValue(0);

  React.useEffect(() => {
    const duration = state === "active" ? 1800 : state === "dormant" ? 4000 : 2800;
    
    breathe.value = withRepeat(
      withSequence(
        withTiming(state === "heavy" ? 1.02 : 1.05, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    float.value = withRepeat(
      withSequence(
        withTiming(state === "dormant" ? -3 : -8, { duration: duration * 1.3, easing: Easing.inOut(Easing.sin) }),
        withTiming(state === "dormant" ? 3 : 8, { duration: duration * 1.3, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    shimmer.value = withRepeat(
      withSequence(
        withTiming(1, { duration: duration * 0.7, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: duration * 0.7, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    glow.value = withRepeat(
      withSequence(
        withTiming(state === "glowing" ? 0.6 : 0.15, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.05, { duration, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    halo.value = withRepeat(
      withSequence(
        withTiming(1, { duration: duration * 1.5, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.4, { duration: duration * 1.5, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    halo2.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: duration * 2, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: duration * 2, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, [state]);

  const bodyStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathe.value }, { translateY: float.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: breathe.value * 1.25 }],
  }));

  const highlightStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + shimmer.value * 0.3,
    transform: [{ translateX: shimmer.value * 2 }],
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: halo.value,
    transform: [{ scale: 0.9 + halo.value * 0.15 }],
  }));

  const haloStyle2 = useAnimatedStyle(() => ({
    opacity: halo2.value,
    transform: [{ scale: 0.95 + halo2.value * 0.12 }],
  }));

  // Forme ovale de la référence — plus large que haute
  const stoneWidth = size * 0.85;
  const stoneHeight = size * 0.72;
  const borderR = size * 0.36;

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center relative">
      {/* Breath halo — external aura */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: size * 1.4,
            height: size * 1.3,
            borderRadius: size * 0.7,
            backgroundColor: state === "glowing" ? "rgba(74,222,128,0.12)" : "rgba(114,192,163,0.08)",
            top: (size - size * 1.3) / 2,
            left: (size - size * 1.4) / 2,
          },
          haloStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            position: "absolute",
            width: size * 1.7,
            height: size * 1.6,
            borderRadius: size * 0.85,
            backgroundColor: "rgba(245,61,120,0.04)",
            top: (size - size * 1.6) / 2,
            left: (size - size * 1.7) / 2,
          },
          haloStyle2,
        ]}
      />

      {/* Outer glow */}
      <Animated.View
        className="absolute rounded-full"
        style={[
          {
            width: size * 0.9,
            height: size * 0.85,
            borderRadius: size * 0.42,
            backgroundColor: state === "glowing" ? "#72C0A3" : "#9DD5BF",
            top: (size - size * 0.85) / 2,
            left: (size - size * 0.9) / 2,
          },
          glowStyle,
        ]}
      />

      {/* Main stone body — ovale comme la référence */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: stoneWidth,
            height: stoneHeight,
            borderRadius: borderR,
            backgroundColor: "#72C0A3",
            top: (size - stoneHeight) / 2,
            left: (size - stoneWidth) / 2,
            shadowColor: "#235A47",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.2,
            shadowRadius: 14,
            elevation: 5,
            overflow: "hidden",
          },
          bodyStyle,
        ]}
      >
        {/* Dégradé de base — du clair en haut au foncé en bas */}
        <View
          className="absolute inset-0"
          style={{
            backgroundColor: "transparent",
          }}
        >
          {/* Reflet principal — ovale, en haut à gauche, comme la référence */}
          <Animated.View
            style={[
              {
                position: "absolute",
                width: stoneWidth * 0.45,
                height: stoneHeight * 0.25,
                backgroundColor: "rgba(255,255,255,0.45)",
                borderRadius: stoneWidth * 0.22,
                top: stoneHeight * 0.08,
                left: stoneWidth * 0.08,
                transform: [{ rotate: "-20deg" }],
              },
              highlightStyle,
            ]}
          />

          {/* Second reflet plus petit */}
          <View
            style={{
              position: "absolute",
              width: stoneWidth * 0.2,
              height: stoneHeight * 0.1,
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: stoneWidth * 0.1,
              top: stoneHeight * 0.18,
              left: stoneWidth * 0.38,
              transform: [{ rotate: "-15deg" }],
            }}
          />

          {/* Veine organique subtile */}
          <Animated.View
            style={[
              {
                position: "absolute",
                width: stoneWidth * 0.6,
                height: stoneHeight * 0.015,
                backgroundColor: "rgba(58, 143, 114, 0.2)",
                borderRadius: stoneHeight * 0.008,
                top: stoneHeight * 0.55,
                left: stoneWidth * 0.15,
                transform: [{ rotate: "8deg" }],
              },
            ]}
          />

          {/* Ombre en bas — donne la rondeur */}
          <View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: stoneHeight * 0.35,
              backgroundColor: "rgba(35, 90, 71, 0.12)",
              borderBottomLeftRadius: borderR,
              borderBottomRightRadius: borderR,
            }}
          />
        </View>
      </Animated.View>

      {/* Petite feuille en haut — comme la référence */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: size * 0.1,
            height: size * 0.14,
            backgroundColor: "#3A8F72",
            borderTopLeftRadius: size * 0.05,
            borderBottomRightRadius: size * 0.05,
            borderTopRightRadius: size * 0.02,
            borderBottomLeftRadius: size * 0.02,
            top: size * 0.08,
            left: size * 0.42,
            transform: [{ rotate: "-12deg" }],
          },
          bodyStyle,
        ]}
      />

      {/* Petit reflet sur la feuille */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: size * 0.04,
            height: size * 0.06,
            backgroundColor: "rgba(255,255,255,0.25)",
            borderRadius: size * 0.02,
            top: size * 0.1,
            left: size * 0.44,
            transform: [{ rotate: "-12deg" }],
          },
          bodyStyle,
        ]}
      />

      {/* Sparkle */}
      <Animated.View
        style={{
          position: "absolute",
          width: size * 0.05,
          height: size * 0.05,
          backgroundColor: "#C5E8D8",
          borderRadius: size * 0.025,
          top: size * 0.18,
          right: size * 0.22,
          opacity: shimmer.value * 0.5,
          transform: [{ scale: 0.7 + shimmer.value * 0.3 }],
        }}
      />
    </View>
  );
}
