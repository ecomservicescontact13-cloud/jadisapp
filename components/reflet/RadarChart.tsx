import React, { useEffect } from "react";
import { View, Text } from "react-native";
import Svg, {
  Polygon,
  Circle,
  Line,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  DOMAINS,
  DOMAIN_LABELS,
  type RefletDomain,
} from "../../store/refletStore";

interface RadarChartProps {
  scores: Record<RefletDomain, number>;
  size?: number;
}

const MAX_SCORE = 9;

export default function RadarChart({ scores, size = 320 }: RadarChartProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();

  const center = size / 2;
  const radius = size * 0.27;
  const angleStep = (2 * Math.PI) / DOMAINS.length;

  const entranceProgress = useSharedValue(reducedMotion ? 1 : 0);
  const labelOpacity = useSharedValue(reducedMotion ? 1 : 0);

  useEffect(() => {
    entranceProgress.value = withTiming(1, {
      duration: 900,
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    });
    labelOpacity.value = withDelay(
      300,
      withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.quad),
      })
    );
  }, [entranceProgress, labelOpacity, reducedMotion]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: entranceProgress.value,
    transform: [{ scale: 0.92 + 0.08 * entranceProgress.value }],
  }));

  const animatedLabelStyle = useAnimatedStyle(() => ({
    opacity: labelOpacity.value,
  }));

  const getCoordinates = (value: number, index: number) => {
    const angle = index * angleStep - Math.PI / 2;
    return {
      x: center + radius * value * Math.cos(angle),
      y: center + radius * value * Math.sin(angle),
    };
  };

  const dataPoints = DOMAINS.map((domain, index) => {
    const value = Math.min(scores[domain] / MAX_SCORE, 1);
    return getCoordinates(value, index);
  });

  const pointsString = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const labelPoints = DOMAINS.map((domain, index) => {
    const angle = index * angleStep - Math.PI / 2;
    const distance = radius + 40;
    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle),
      label: DOMAIN_LABELS[domain],
      value: scores[domain],
    };
  });

  const gridLevels = [
    { level: 0.33, opacity: 0.08 },
    { level: 0.66, opacity: 0.12 },
    { level: 1, opacity: 0.18 },
  ];

  const jade = ThemeTokens.colors.jade[400];
  const jadeLight = ThemeTokens.colors.jade[200];
  const gold = ThemeTokens.colors.gold[400];
  const cream = ThemeTokens.colors.cream[50];

  return (
    <Animated.View
      style={[{ width: size, height: size, alignSelf: "center" }, animatedContainerStyle]}
    >
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id="radarBg" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={jade} stopOpacity={0.12} />
            <Stop offset="70%" stopColor={jade} stopOpacity={0.04} />
            <Stop offset="100%" stopColor={jade} stopOpacity={0} />
          </RadialGradient>

          <LinearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={jade} stopOpacity={0.45} />
            <Stop offset="60%" stopColor={gold} stopOpacity={0.22} />
            <Stop offset="100%" stopColor={jadeLight} stopOpacity={0.12} />
          </LinearGradient>

          <LinearGradient id="radarStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={jadeLight} />
            <Stop offset="50%" stopColor={gold} />
            <Stop offset="100%" stopColor={jade} />
          </LinearGradient>
        </Defs>

        <Circle cx={center} cy={center} r={radius + 8} fill="url(#radarBg)" />

        {gridLevels.map(({ level, opacity }) => {
          const gridPoints = DOMAINS.map((_, index) => {
            const coords = getCoordinates(level, index);
            return `${coords.x},${coords.y}`;
          }).join(" ");
          return (
            <Polygon
              key={level}
              points={gridPoints}
              fill="none"
              stroke={cream}
              strokeOpacity={opacity}
              strokeWidth={1}
            />
          );
        })}

        {DOMAINS.map((_, index) => {
          const coords = getCoordinates(1, index);
          return (
            <Line
              key={index}
              x1={center}
              y1={center}
              x2={coords.x}
              y2={coords.y}
              stroke={cream}
              strokeOpacity={0.1}
              strokeWidth={1}
            />
          );
        })}

        <Polygon
          points={pointsString}
          fill="none"
          stroke={gold}
          strokeOpacity={0.25}
          strokeWidth={6}
          strokeLinejoin="round"
        />

        <Polygon
          points={pointsString}
          fill="url(#radarFill)"
          stroke="url(#radarStroke)"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {DOMAINS.map((domain, index) => {
          const value = Math.min(scores[domain] / MAX_SCORE, 1);
          const coords = getCoordinates(value, index);
          return (
            <React.Fragment key={domain}>
              <Circle
                cx={coords.x}
                cy={coords.y}
                r={8}
                fill={gold}
                fillOpacity={0.18}
              />
              <Circle
                cx={coords.x}
                cy={coords.y}
                r={4.5}
                fill={ThemeTokens.surfaces.bg}
                stroke={gold}
                strokeWidth={2}
              />
              <Circle
                cx={coords.x}
                cy={coords.y}
                r={2}
                fill={jadeLight}
              />
            </React.Fragment>
          );
        })}
      </Svg>

      <Animated.View
        style={[
          {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          },
          animatedLabelStyle,
        ]}
        pointerEvents="none"
      >
        {labelPoints.map((item, index) => {
          const isTop = item.y < center;
          const isLeft = item.x < center;
          const isCenterHorizontal = Math.abs(item.x - center) < 10;

          return (
            <View
              key={index}
              style={{
                position: "absolute",
                left: item.x,
                top: item.y,
                transform: [
                  { translateX: isCenterHorizontal ? 0 : isLeft ? 14 : -14 },
                  { translateY: isTop ? -18 : 18 },
                ],
                alignItems: isCenterHorizontal
                  ? "center"
                  : isLeft
                  ? "flex-start"
                  : "flex-end",
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 0.3,
                  color: cream,
                  textAlign: isCenterHorizontal
                    ? "center"
                    : isLeft
                    ? "left"
                    : "right",
                }}
              >
                {item.label}
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 15,
                  color: gold,
                  marginTop: 1,
                }}
              >
                {item.value}
              </Text>
            </View>
          );
        })}
      </Animated.View>
    </Animated.View>
  );
}
