import React from "react";
import { View, useWindowDimensions, PanResponder } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from "react-native-reanimated";
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { type GardenTheme } from "../../store/miftahStore";

interface GardenWorldsProps {
  unlockedThemes: GardenTheme[];
  initialIndex?: number;
  onScrollTo?: (index: number) => void;
}

interface DimensionsLike {
  width: number;
  height: number;
}

// ============================================================
// PARTICLES
// ============================================================
function Particles({
  count,
  color,
  type,
  dims,
}: {
  count: number;
  color: string;
  type: "sand" | "petal" | "leaf";
  dims: DimensionsLike;
}) {
  const reducedMotion = useReducedMotion();
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * dims.width,
      y: Math.random() * dims.height,
      size: 2 + Math.random() * (type === "sand" ? 2 : 4),
      duration: 8000 + Math.random() * 12000,
      delay: Math.random() * 5000,
      amplitude: 20 + Math.random() * 40,
    }));
  }, [count, type, dims.width, dims.height]);

  return (
    <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }} pointerEvents="none">
      {particles.map((p) => (
        <FloatingParticle key={p.id} particle={p} color={color} reducedMotion={reducedMotion} type={type} dims={dims} />
      ))}
    </View>
  );
}

function FloatingParticle({
  particle,
  color,
  reducedMotion,
  type,
  dims,
}: {
  particle: { id: number; x: number; y: number; size: number; duration: number; delay: number; amplitude: number };
  color: string;
  reducedMotion: boolean;
  type: "sand" | "petal" | "leaf";
  dims: DimensionsLike;
}) {
  const progress = useSharedValue(0);
  const sway = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    progress.value = withDelay(
      particle.delay,
      withRepeat(
        withTiming(1, { duration: particle.duration, easing: Easing.linear }),
        -1,
        false
      )
    );
    sway.value = withDelay(
      particle.delay,
      withRepeat(
        withTiming(1, { duration: particle.duration * 0.7, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: progress.value * dims.height * 0.6 - (type === "sand" ? dims.height * 0.1 : 0) },
      { translateX: (sway.value - 0.5) * particle.amplitude },
      { rotate: `${progress.value * 360}deg` },
    ],
    opacity: 0.3 + Math.sin(progress.value * Math.PI) * 0.4,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: particle.x,
          top: particle.y,
          width: particle.size,
          height: particle.size,
          borderRadius: type === "sand" ? particle.size / 2 : type === "petal" ? particle.size / 2 : 0,
          backgroundColor: color,
        },
        type === "leaf" && {
          borderTopLeftRadius: particle.size,
          borderBottomRightRadius: particle.size,
          borderTopRightRadius: 2,
          borderBottomLeftRadius: 2,
        },
        style,
      ]}
    />
  );
}

// ============================================================
// DESERT WORLD
// ============================================================
function DesertWorld({ dims }: { dims: DimensionsLike }) {
  const { width: W, height: H } = dims;
  const reducedMotion = useReducedMotion();
  const sunPulse = useSharedValue(0);
  const duneShift = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    sunPulse.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }), -1, true);
    duneShift.value = withRepeat(withTiming(1, { duration: 20000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, []);

  const sunStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + sunPulse.value * 0.08 }],
    opacity: 0.25 - sunPulse.value * 0.05,
  }));

  const duneStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (duneShift.value - 0.5) * 20 }],
  }));

  return (
    <View style={{ width: W, height: H, position: "relative", overflow: "hidden" }}>
      {/* Ciel */}
      <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="desertSky" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FDF8F0" />
              <Stop offset="50%" stopColor="#F5E6C8" />
              <Stop offset="100%" stopColor="#E8D4A8" />
            </LinearGradient>
          </Defs>
          <Path d={`M0 0 H${W} V${H} H0 Z`} fill="url(#desertSky)" />
        </Svg>
      </View>

      {/* Soleil */}
      <View style={{ position: "absolute", top: H * 0.12, right: W * 0.1 }}>
        <Animated.View
          style={[
            {
              position: "absolute",
              top: -30,
              left: -30,
              width: Math.min(140, W * 0.35),
              height: Math.min(140, W * 0.35),
              borderRadius: Math.min(70, W * 0.175),
              backgroundColor: "#D9AE52",
            },
            sunStyle,
          ]}
        />
        <View
          style={{
            width: Math.min(80, W * 0.22),
            height: Math.min(80, W * 0.22),
            borderRadius: Math.min(40, W * 0.11),
            backgroundColor: "#D9AE52",
            opacity: 0.5,
          }}
        />
      </View>

      {/* Particules de sable */}
      <Particles count={25} color="#D9AE52" type="sand" dims={dims} />

      {/* Dunes arrière */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: 0,
            left: -20,
            right: -20,
            height: H * 0.45,
          },
          duneStyle,
        ]}
      >
        <Svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
          <Path
            d="M0 200 L0 120 Q60 80 120 120 T240 110 T400 130 V200 Z"
            fill="#E7C87A"
            fillOpacity={0.4}
          />
        </Svg>
      </Animated.View>

      {/* Dunes avant */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: H * 0.35,
        }}
      >
        <Svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="duneFront" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#D9AE52" />
              <Stop offset="100%" stopColor="#B0802A" />
            </LinearGradient>
          </Defs>
          <Path
            d="M0 200 L0 150 Q80 110 160 150 T320 140 T400 160 V200 Z"
            fill="url(#duneFront)"
            fillOpacity={0.55}
          />
        </Svg>
      </View>
    </View>
  );
}

// ============================================================
// OASIS WORLD
// ============================================================
function OasisWorld({ dims }: { dims: DimensionsLike }) {
  const { width: W, height: H } = dims;
  const reducedMotion = useReducedMotion();
  const waterShimmer = useSharedValue(0);
  const palmSway1 = useSharedValue(0);
  const palmSway2 = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    waterShimmer.value = withRepeat(withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.sin) }), -1, true);
    palmSway1.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }), -1, true);
    palmSway2.value = withRepeat(withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, []);

  const waterStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + waterShimmer.value * 0.15,
    transform: [{ scale: 1 + waterShimmer.value * 0.02 }],
  }));

  const palmStyle1 = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(palmSway1.value - 0.5) * 4}deg` }],
  }));

  const palmStyle2 = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(palmSway2.value - 0.5) * -3}deg` }],
  }));

  const palmSize1 = Math.min(110, W * 0.3);
  const palmSize2 = Math.min(130, W * 0.34);

  return (
    <View style={{ width: W, height: H, position: "relative", overflow: "hidden" }}>
      {/* Ciel */}
      <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="oasisSky" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#F5F9F7" />
              <Stop offset="50%" stopColor="#E8F0ED" />
              <Stop offset="100%" stopColor="#D4E5DE" />
            </LinearGradient>
          </Defs>
          <Path d={`M0 0 H${W} V${H} H0 Z`} fill="url(#oasisSky)" />
        </Svg>
      </View>

      {/* Soleil / Lune */}
      <View style={{ position: "absolute", top: H * 0.1, right: W * 0.12 }}>
        <View
          style={{
            width: Math.min(70, W * 0.18),
            height: Math.min(70, W * 0.18),
            borderRadius: Math.min(35, W * 0.09),
            backgroundColor: "#82BBA3",
            opacity: 0.35,
          }}
        />
      </View>

      {/* Eau */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: H * 0.28,
            left: W * 0.12,
            right: W * 0.12,
            height: H * 0.14,
            borderRadius: H * 0.07,
            backgroundColor: "#82BBA3",
          },
          waterStyle,
        ]}
      />

      {/* Particules */}
      <Particles count={15} color="#2C5E4F" type="leaf" dims={dims} />

      {/* Palmiers */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: H * 0.22,
            left: W * 0.05,
            width: palmSize1,
            height: palmSize1 * 2.18,
          },
          palmStyle1,
        ]}
      >
        <Svg width={palmSize1 * 0.91} height={palmSize1 * 2} viewBox="0 0 100 220">
          <Path d="M50 220 V80" stroke="#2C5E4F" strokeWidth={6} strokeLinecap="round" strokeOpacity={0.5} />
          <Path d="M50 90 Q20 60 10 30 Q25 55 50 80 Q75 55 90 30 Q80 60 50 90" fill="#2C5E4F" fillOpacity={0.3} />
          <Path d="M50 120 Q25 100 15 75 Q30 95 50 110 Q70 95 85 75 Q75 100 50 120" fill="#2C5E4F" fillOpacity={0.2} />
        </Svg>
      </Animated.View>

      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: H * 0.18,
            right: W * 0.02,
            width: palmSize2,
            height: palmSize2 * 2.15,
          },
          palmStyle2,
        ]}
      >
        <Svg width={palmSize2 * 0.92} height={palmSize2 * 2} viewBox="0 0 100 220">
          <Path d="M50 220 V70" stroke="#2C5E4F" strokeWidth={7} strokeLinecap="round" strokeOpacity={0.5} />
          <Path d="M50 80 Q15 50 5 15 Q25 45 50 70 Q75 45 95 15 Q85 50 50 80" fill="#2C5E4F" fillOpacity={0.3} />
          <Path d="M50 110 Q20 90 10 60 Q30 85 50 100 Q70 85 90 60 Q80 90 50 110" fill="#2C5E4F" fillOpacity={0.2} />
        </Svg>
      </Animated.View>

      {/* Dunes basses */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: H * 0.22,
        }}
      >
        <Svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none">
          <Path d="M0 150 L0 90 Q80 60 160 90 T320 80 T400 100 V150 Z" fill="#2C5E4F" fillOpacity={0.25} />
        </Svg>
      </View>
    </View>
  );
}

// ============================================================
// GARDEN WORLD
// ============================================================
function GardenWorld({ dims }: { dims: DimensionsLike }) {
  const { width: W, height: H } = dims;
  const reducedMotion = useReducedMotion();
  const bloom = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    bloom.value = withRepeat(withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.2 + bloom.value * 0.15,
    transform: [{ scale: 1 + bloom.value * 0.1 }],
  }));

  const sunSize = Math.min(80, W * 0.22);

  return (
    <View style={{ width: W, height: H, position: "relative", overflow: "hidden" }}>
      {/* Ciel */}
      <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FBF5F7" />
              <Stop offset="50%" stopColor="#F5E8EB" />
              <Stop offset="100%" stopColor="#EBD4DA" />
            </LinearGradient>
          </Defs>
          <Path d={`M0 0 H${W} V${H} H0 Z`} fill="url(#gardenSky)" />
        </Svg>
      </View>

      {/* Soleil doux */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: H * 0.08,
            right: W * 0.1,
            width: sunSize,
            height: sunSize,
            borderRadius: sunSize / 2,
            backgroundColor: "#D4A574",
          },
          glowStyle,
        ]}
      />

      {/* Pétales */}
      <Particles count={20} color="#9B2335" type="petal" dims={dims} />

      {/* Collines de jardin */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: H * 0.4,
        }}
      >
        <Svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="gardenHill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#82BBA3" />
              <Stop offset="100%" stopColor="#2C5E4F" />
            </LinearGradient>
          </Defs>
          <Path d="M0 200 L0 100 Q80 60 160 100 T320 90 T400 110 V200 Z" fill="url(#gardenHill)" fillOpacity={0.3} />
          <Path d="M0 200 L0 130 Q100 100 200 130 T400 120 V200 Z" fill="#9B2335" fillOpacity={0.15} />
        </Svg>
      </View>

      {/* Fleurs */}
      {[0.12, 0.32, 0.55, 0.78].map((x, i) => (
        <GardenFlower
          key={i}
          x={W * x}
          bottom={H * (0.32 + (i % 2) * 0.04)}
          color={i % 2 === 0 ? "#9B2335" : "#D4A574"}
          delay={i * 800}
          scale={Math.min(1, W / 360)}
        />
      ))}

      {/* Papillons */}
      <Butterfly x={W * 0.25} y={H * 0.35} color="#D4A574" delay={0} scale={Math.min(1, W / 360)} />
      <Butterfly x={W * 0.7} y={H * 0.42} color="#9B2335" delay={1200} scale={Math.min(1, W / 360)} />
    </View>
  );
}

function Butterfly({
  x,
  y,
  color,
  delay,
  scale = 1,
}: {
  x: number;
  y: number;
  color: string;
  delay: number;
  scale?: number;
}) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    progress.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.sin) }), -1, false)
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: Math.sin(progress.value * Math.PI * 2) * 30 },
      { translateY: Math.cos(progress.value * Math.PI * 3) * 15 },
      { scale },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: x,
          top: y,
          width: 24 * scale,
          height: 24 * scale,
        },
        style,
      ]}
      pointerEvents="none"
    >
      <Svg width={24 * scale} height={24 * scale} viewBox="0 0 24 24">
        <Path
          d="M12 12 Q6 6 4 10 Q6 14 12 12 Q18 6 20 10 Q18 14 12 12 Z"
          fill={color}
          fillOpacity={0.35}
        />
        <Path d="M12 12 V20" stroke={color} strokeWidth={2} strokeOpacity={0.4} />
      </Svg>
    </Animated.View>
  );
}

function GardenFlower({
  x,
  bottom,
  color,
  delay,
  scale = 1,
}: {
  x: number;
  bottom: number;
  color: string;
  delay: number;
  scale?: number;
}) {
  const reducedMotion = useReducedMotion();
  const flowerScale = useSharedValue(reducedMotion ? 1 : 0.8);
  const sway = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    flowerScale.value = withDelay(delay, withSpring(1, { stiffness: 200, damping: 15 }));
    sway.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.sin) }), -1, true)
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: flowerScale.value * scale }, { rotate: `${(sway.value - 0.5) * 6}deg` }],
  }));

  const size = 40 * scale;

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: x,
          bottom,
          width: size,
          height: size * 1.75,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Svg width={size} height={size * 1.75} viewBox="0 0 40 70">
        <Path d="M20 70 V30" stroke="#2C5E4F" strokeWidth={3} strokeLinecap="round" strokeOpacity={0.4} />
        <Circle cx="20" cy="22" r="12" fill={color} fillOpacity={0.35} />
        <Circle cx="12" cy="28" r="6" fill={color} fillOpacity={0.2} />
        <Circle cx="28" cy="28" r="6" fill={color} fillOpacity={0.2} />
        <Circle cx="20" cy="14" r="6" fill={color} fillOpacity={0.2} />
      </Svg>
    </Animated.View>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function GardenWorlds({ unlockedThemes, initialIndex = 0 }: GardenWorldsProps) {
  const { width: W, height: H } = useWindowDimensions();
  const dims = React.useMemo(() => ({ width: W, height: H }), [W, H]);
  const reducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);
  const scrollX = useSharedValue(-initialIndex * W);
  const activeIndex = useSharedValue(initialIndex);
  const translateX = useSharedValue(-initialIndex * W);
  const panStartX = useSharedValue(0);
  const panStartTranslate = useSharedValue(0);

  const themes: GardenTheme[] = ["desert", "oasis", "garden"];

  const maxIndex = Math.max(0, unlockedThemes.length - 1);

  const goToIndex = React.useCallback(
    (index: number, animated = true) => {
      const clamped = Math.max(0, Math.min(index, maxIndex));
      activeIndex.value = clamped;
      scrollX.value = -clamped * W;
      if (animated) {
        translateX.value = withSpring(-clamped * W, { stiffness: 300, damping: 30 });
      } else {
        translateX.value = -clamped * W;
      }
    },
    [maxIndex, W]
  );

  React.useEffect(() => {
    const clamped = Math.max(0, Math.min(initialIndex, maxIndex));
    setCurrentIndex(clamped);
    activeIndex.value = clamped;
    scrollX.value = -clamped * W;
    translateX.value = -clamped * W;
  }, [initialIndex, maxIndex, W]);

  const panResponder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_evt, gestureState) => {
          return Math.abs(gestureState.dx) > 8 && Math.abs(gestureState.dy) < Math.abs(gestureState.dx) * 1.2;
        },
        onPanResponderGrant: () => {
          panStartX.value = 0;
          panStartTranslate.value = translateX.value;
        },
        onPanResponderMove: (_evt, gestureState) => {
          const raw = panStartTranslate.value + gestureState.dx;
          const min = -maxIndex * W;
          const max = 0;
          translateX.value = Math.max(min, Math.min(max, raw));
          scrollX.value = translateX.value;
        },
        onPanResponderRelease: (_evt, gestureState) => {
          const velocity = gestureState.vx;
          let nextIndex = activeIndex.value;

          if (velocity < -0.5) {
            nextIndex = Math.min(maxIndex, activeIndex.value + 1);
          } else if (velocity > 0.5) {
            nextIndex = Math.max(0, activeIndex.value - 1);
          } else if (gestureState.dx < -W * 0.15) {
            nextIndex = Math.min(maxIndex, activeIndex.value + 1);
          } else if (gestureState.dx > W * 0.15) {
            nextIndex = Math.max(0, activeIndex.value - 1);
          }

          goToIndex(nextIndex, true);
          setCurrentIndex(nextIndex);
        },
      }),
    [goToIndex, maxIndex, W]
  );

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={{ flex: 1 }} {...panResponder.panHandlers}>
      <Animated.View
        style={[
          {
            flexDirection: "row",
            width: W * 3,
            height: H,
          },
          containerStyle,
        ]}
      >
        <DesertWorld dims={dims} />
        <OasisWorld dims={dims} />
        <GardenWorld dims={dims} />
      </Animated.View>

      {/* Indicateurs de page */}
      <View
        style={{
          position: "absolute",
          bottom: Math.max(100, H * 0.14),
          left: 0,
          right: 0,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
        }}
        pointerEvents="none"
      >
        {themes.map((theme, index) => {
          const isUnlocked = unlockedThemes.includes(theme) || index === 0;
          return (
            <PageIndicator key={theme} index={index} activeIndex={currentIndex} isUnlocked={isUnlocked} />
          );
        })}
      </View>
    </View>
  );
}

function PageIndicator({
  index,
  activeIndex,
  isUnlocked,
}: {
  index: number;
  activeIndex: number;
  isUnlocked: boolean;
}) {
  const isActive = activeIndex === index;
  return (
    <View
      style={{
        width: isActive ? 24 : 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: isActive ? (isUnlocked ? "#B0802A" : "#9CA3AF") : "rgba(176, 128, 42, 0.3)",
        opacity: isUnlocked ? 1 : 0.5,
      }}
    />
  );
}
