import React, { useCallback, useState } from "react";
import { View, Pressable, Platform } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
  withRepeat,
  withDelay,
  Easing,
} from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Stop, Path, Ellipse } from "react-native-svg";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface JadeMascotProps {
  size?: number;
  interactive?: boolean;
  animate?: boolean;
}

interface Heart {
  id: number;
  tx: number;
}

function HeartParticle({ size, tx }: { size: number; tx: number }) {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0.5);
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);

  React.useEffect(() => {
    opacity.value = withTiming(0, { duration: 1000, easing: Easing.out(Easing.quad) });
    scale.value = withTiming(1.2, { duration: 1000, easing: Easing.out(Easing.quad) });
    translateY.value = withTiming(-size * 0.66, { duration: 1000, easing: Easing.out(Easing.quad) });
    translateX.value = withTiming(tx, { duration: 1000, easing: Easing.out(Easing.quad) });
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }, { translateX: translateX.value }, { translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: "50%",
          top: "40%",
          width: size * 0.12,
          height: size * 0.12,
          marginLeft: -(size * 0.06),
          marginTop: -(size * 0.06),
          alignItems: "center",
          justifyContent: "center",
          zIndex: 20,
          pointerEvents: "none",
        },
        style,
      ]}
    >
      <Svg width={size * 0.12} height={size * 0.12} viewBox="0 0 24 24">
        <Path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="#FF69B4"
        />
      </Svg>
    </Animated.View>
  );
}

export default function JadeMascot({ size = 180, interactive = true, animate = true }: JadeMascotProps) {
  const reducedMotion = useReducedMotion();
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isBigJumping, setIsBigJumping] = useState(false);

  const floatingY = useSharedValue(0);
  const floatingScale = useSharedValue(1);
  const jumpY = useSharedValue(0);
  const jumpScale = useSharedValue(1);

  const shouldAnimate = animate && !reducedMotion;

  React.useEffect(() => {
    if (!shouldAnimate) return;

    floatingY.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 600, easing: Easing.inOut(Easing.sin) }),
        withTiming(-size * 0.18, { duration: 500, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    floatingScale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 600, easing: Easing.inOut(Easing.sin) }),
        withTiming(1.03, { duration: 500, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, [shouldAnimate, size]);

  React.useEffect(() => {
    if (!isBigJumping) {
      jumpY.value = 0;
      jumpScale.value = 1;
      return;
    }
    jumpY.value = withSequence(
      withTiming(-size * 0.55, { duration: 350, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: 350, easing: Easing.in(Easing.quad) })
    );
    jumpScale.value = withSequence(
      withTiming(1.05, { duration: 350, easing: Easing.out(Easing.quad) }),
      withTiming(1, { duration: 350, easing: Easing.in(Easing.quad) })
    );
  }, [isBigJumping, size]);

  const spawnHearts = useCallback(() => {
    const newHearts: Heart[] = Array.from({ length: 4 }, (_, i) => ({
      id: Date.now() + i,
      tx: (Math.random() - 0.5) * size * 0.9,
    }));
    setHearts((prev) => [...prev, ...newHearts]);
    newHearts.forEach((h) => {
      setTimeout(() => {
        setHearts((prev) => prev.filter((p) => p.id !== h.id));
      }, 1100);
    });
  }, [size]);

  const handleInteraction = useCallback(() => {
    if (!interactive || isBigJumping || !shouldAnimate) return;
    setIsBigJumping(true);
    spawnHearts();
    setTimeout(() => setIsBigJumping(false), 700);
  }, [interactive, isBigJumping, shouldAnimate, spawnHearts]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatingY.value + jumpY.value }, { scale: floatingScale.value * jumpScale.value }],
  }));

  const Wrapper = interactive ? Pressable : View;
  const wrapperProps = interactive ? { onPress: handleInteraction } : {};

  return (
    <View
      style={{
        width: size * 1.2,
        height: size * 1.2,
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      {/* Shadow */}
      {shouldAnimate && (
        <Animated.View
          style={{
            position: "absolute",
            width: size * 0.65,
            height: size * 0.12,
            borderRadius: (size * 0.12) / 2,
            bottom: size * 0.08,
            backgroundColor: "rgba(27, 67, 50, 0.10)",
            transform: [{ scaleX: isBigJumping ? 0.6 : 1 }],
            opacity: isBigJumping ? 0.5 : 1,
          }}
        />
      )}

      {/* Hearts */}
      {hearts.map((heart) => (
        <HeartParticle key={heart.id} size={size} tx={heart.tx} />
      ))}

      <Wrapper {...wrapperProps}>
        <Animated.View
          style={[
            {
              width: size,
              height: size * 0.833,
            },
            shouldAnimate ? animatedStyle : undefined,
          ]}
        >
          <Svg
            viewBox="0 0 200 170"
            width={size}
            height={size * 0.833}
            style={{
              display: "flex",
              ...(Platform.OS === "web"
                ? { filter: "drop-shadow(0 14px 24px rgba(27, 67, 50, 0.18))" }
                : {}),
            }}
          >
            <Defs>
              <RadialGradient id="jadeBody" cx="35%" cy="30%" r="75%" gradientUnits="objectBoundingBox">
                <Stop offset="0%" stopColor="#B7F0DB" />
                <Stop offset="45%" stopColor="#88D8B0" />
                <Stop offset="100%" stopColor="#2D6A4F" />
              </RadialGradient>
              <RadialGradient id="jadeShine" cx="40%" cy="25%" r="60%" gradientUnits="objectBoundingBox">
                <Stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                <Stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </RadialGradient>
            </Defs>

            <Path
              d="M100 155c-45 0-82-28-82-65 0-25 20-50 48-58 10-3 21-5 34-5s24 2 34 5c28 8 48 33 48 58 0 37-37 65-82 65z"
              fill="url(#jadeBody)"
            />

            <Ellipse
              cx={75}
              cy={55}
              rx={35}
              ry={22}
              fill="url(#jadeShine)"
              transform="rotate(-20 75 55)"
            />
            <Ellipse
              cx={130}
              cy={105}
              rx={18}
              ry={10}
              fill="rgba(255,255,255,0.18)"
              transform="rotate(15 130 105)"
            />

            <Path
              d="M55 100c10-8 25-6 35 2"
              stroke="rgba(27,67,50,0.12)"
              strokeWidth={3}
              strokeLinecap="round"
              fill="none"
            />
            <Path
              d="M125 85c8-6 22-4 28 4"
              stroke="rgba(27,67,50,0.10)"
              strokeWidth={3}
              strokeLinecap="round"
              fill="none"
            />

            <Path d="M100 28c-8-12-6-24 0-28 6 4 8 16 0 28z" fill="#2D6A4F" />
            <Path d="M100 28c8-10 18-14 22-10-4 6-14 10-22 10z" fill="#1B4332" opacity={0.85} />
          </Svg>
        </Animated.View>
      </Wrapper>
    </View>
  );
}
