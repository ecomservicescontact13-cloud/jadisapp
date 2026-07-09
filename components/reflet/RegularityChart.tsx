import React, { useEffect, useMemo } from "react";
import { View, Text } from "react-native";
import Svg, {
  Rect,
  Line,
  Polyline,
  Polygon,
  Circle,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useRegularityStore, type DailySnapshot } from "../../store/regularityStore";

function formatDayLabel(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("fr-FR", { weekday: "narrow" });
}

function isToday(dateStr: string) {
  const today = new Date().toISOString().split("T")[0];
  return dateStr === today;
}

function scoreColor(score: number, tokens: ReturnType<typeof useTokens>) {
  if (score >= 0.7) return tokens.colors.jade[400];
  if (score >= 0.4) return tokens.colors.gold[400];
  return tokens.colors.rose[700];
}

function ScoreGradient({ id, score }: { id: string; score: number }) {
  if (score >= 0.7) {
    return (
      <LinearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <Stop offset="0%" stopColor="#5A9A80" />
        <Stop offset="100%" stopColor="#2C5E4A" />
      </LinearGradient>
    );
  }
  if (score >= 0.4) {
    return (
      <LinearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <Stop offset="0%" stopColor="#E7C87A" />
        <Stop offset="100%" stopColor="#B0802A" />
      </LinearGradient>
    );
  }
  return (
    <LinearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
      <Stop offset="0%" stopColor="#C85A6A" />
      <Stop offset="100%" stopColor="#9B2335" />
    </LinearGradient>
  );
}

interface ChartProps {
  isRecalibrating?: boolean;
}

export function WeeklyBarChart({ isRecalibrating = false }: ChartProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { getLastDays } = useRegularityStore();
  const data = useMemo(() => getLastDays(7), [getLastDays]);

  const width = 320;
  const height = 160;
  const padding = { top: 24, right: 12, bottom: 32, left: 32 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const barWidth = (chartWidth / data.length) * 0.55;
  const gap = chartWidth / data.length;

  const entranceProgress = useSharedValue(reducedMotion ? 1 : 0);
  const recalibrationPulse = useSharedValue(1);

  useEffect(() => {
    entranceProgress.value = withTiming(1, {
      duration: 800,
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    });
  }, [entranceProgress, reducedMotion]);

  useEffect(() => {
    if (isRecalibrating) {
      recalibrationPulse.value = withRepeat(
        withSequence(
          withTiming(1.04, { duration: 550, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 550, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
    } else {
      recalibrationPulse.value = withTiming(1, { duration: 300 });
    }
  }, [isRecalibrating, recalibrationPulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.6 + 0.4 * entranceProgress.value,
    transform: [{ scale: recalibrationPulse.value }],
  }));

  if (data.length === 0) {
    return (
      <View style={{ height, justifyContent: "center", alignItems: "center" }}>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: "rgba(247, 244, 236, 0.65)",
          }}
        >
          Pas encore d’historique
        </Text>
      </View>
    );
  }

  return (
    <View>
      <View style={{ marginBottom: 12 }}>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 10,
            letterSpacing: 1.5,
            color: ThemeTokens.colors.gold[400],
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Régularité 7 jours
        </Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: "rgba(247, 244, 236, 0.65)",
            lineHeight: 18,
          }}
        >
          Tes quotidiens sur la dernière semaine.
        </Text>
      </View>

      <Animated.View style={animatedStyle}>
        <Svg width={width} height={height}>
          <Defs>
            {data.map((day, index) => (
              <ScoreGradient
                key={`grad-${index}`}
                id={`barGrad-${index}`}
                score={day.globalScore}
              />
            ))}
          </Defs>

          {/* Grille horizontale */}
          {[0, 0.5, 1].map((t) => (
            <Line
              key={t}
              x1={padding.left}
              y1={padding.top + chartHeight * (1 - t)}
              x2={width - padding.right}
              y2={padding.top + chartHeight * (1 - t)}
              stroke="rgba(247,244,236,0.08)"
              strokeWidth={1}
            />
          ))}

          {data.map((day, index) => {
            const x = padding.left + index * gap + (gap - barWidth) / 2;
            const targetH = Math.max(day.globalScore * chartHeight, 4);
            const y = padding.top + chartHeight - targetH;
            const color = scoreColor(day.globalScore, ThemeTokens);
            const today = isToday(day.date);

            return (
              <React.Fragment key={day.date}>
                {/* Halo subtil derrière la barre */}
                <Rect
                  x={x - 2}
                  y={y - 2}
                  width={barWidth + 4}
                  height={targetH + 4}
                  rx={8}
                  fill={color}
                  fillOpacity={0.12}
                />

                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={targetH}
                  rx={8}
                  fill={`url(#barGrad-${index})`}
                />

                {/* Valeur au-dessus */}
                <SvgText
                  x={x + barWidth / 2}
                  y={y - 8}
                  fill={ThemeTokens.colors.cream[50]}
                  fontSize={9}
                  fontFamily="InterSemiBold"
                  textAnchor="middle"
                >
                  {Math.round(day.globalScore * 100)}%
                </SvgText>

                {/* Jour en bas */}
                <SvgText
                  x={x + barWidth / 2}
                  y={height - 10}
                  fill={today ? ThemeTokens.colors.gold[400] : "rgba(247,244,236,0.65)"}
                  fontSize={10}
                  fontFamily={today ? "InterSemiBold" : "InterMedium"}
                  textAnchor="middle"
                >
                  {formatDayLabel(day.date)}
                </SvgText>

                {/* Indicateur jour actuel */}
                {today && (
                  <Circle
                    cx={x + barWidth / 2}
                    cy={height - 4}
                    r={2}
                    fill={ThemeTokens.colors.gold[400]}
                  />
                )}
              </React.Fragment>
            );
          })}
        </Svg>
      </Animated.View>
    </View>
  );
}

export function MonthlyLineChart({ isRecalibrating = false }: ChartProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { getLastDays } = useRegularityStore();
  const data = useMemo(() => getLastDays(30), [getLastDays]);

  const width = 320;
  const height = 160;
  const padding = { top: 24, right: 12, bottom: 24, left: 32 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const entranceProgress = useSharedValue(reducedMotion ? 1 : 0);
  const recalibrationPulse = useSharedValue(1);

  useEffect(() => {
    entranceProgress.value = withTiming(1, {
      duration: 900,
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    });
  }, [entranceProgress, reducedMotion]);

  useEffect(() => {
    if (isRecalibrating) {
      recalibrationPulse.value = withRepeat(
        withSequence(
          withTiming(1.03, { duration: 600, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 600, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
    } else {
      recalibrationPulse.value = withTiming(1, { duration: 300 });
    }
  }, [isRecalibrating, recalibrationPulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: entranceProgress.value,
    transform: [{ scale: recalibrationPulse.value }],
  }));

  if (data.length < 2) {
    return (
      <View style={{ height, justifyContent: "center", alignItems: "center" }}>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: "rgba(247, 244, 236, 0.65)",
          }}
        >
          Historique insuffisant
        </Text>
      </View>
    );
  }

  const points = data.map((day, index) => {
    const x = padding.left + (index / (data.length - 1)) * chartWidth;
    const y = padding.top + chartHeight - day.globalScore * chartHeight;
    return { x, y, day };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = `${points[0].x},${padding.top + chartHeight} ${linePoints} ${
    points[points.length - 1].x
  },${padding.top + chartHeight}`;

  const averageScore =
    data.reduce((sum, d) => sum + d.globalScore, 0) / data.length;

  return (
    <View>
      <View style={{ marginBottom: 12 }}>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 10,
            letterSpacing: 1.5,
            color: ThemeTokens.colors.gold[400],
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Tendance 30 jours
        </Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: "rgba(247, 244, 236, 0.65)",
            lineHeight: 18,
          }}
        >
          Moyenne :{" "}
          <Text style={{ color: ThemeTokens.colors.cream[50], fontFamily: "InterSemiBold" }}>
            {Math.round(averageScore * 100)}%
          </Text>
        </Text>
      </View>

      <Animated.View style={animatedStyle}>
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#5A9A80" stopOpacity={0.35} />
              <Stop offset="60%" stopColor="#D9AE52" stopOpacity={0.12} />
              <Stop offset="100%" stopColor="#D9AE52" stopOpacity={0} />
            </LinearGradient>
            <LinearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#2C5E4A" />
              <Stop offset="40%" stopColor="#5A9A80" />
              <Stop offset="70%" stopColor="#D9AE52" />
              <Stop offset="100%" stopColor="#B0802A" />
            </LinearGradient>
          </Defs>

          {/* Grille horizontale */}
          {[0, 0.5, 1].map((t) => (
            <Line
              key={t}
              x1={padding.left}
              y1={padding.top + chartHeight * (1 - t)}
              x2={width - padding.right}
              y2={padding.top + chartHeight * (1 - t)}
              stroke="rgba(247,244,236,0.08)"
              strokeWidth={1}
            />
          ))}

          {/* Aire sous la courbe */}
          <Polygon points={areaPoints} fill="url(#areaGrad)" />

          {/* Ligne principale */}
          <Polyline
            points={linePoints}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Halo ligne */}
          <Polyline
            points={linePoints}
            fill="none"
            stroke={ThemeTokens.colors.gold[400]}
            strokeOpacity={0.15}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Points clés : min, max, dernier */}
          {(() => {
            let minIndex = 0;
            let maxIndex = 0;
            points.forEach((p, i) => {
              if (p.day.globalScore < points[minIndex].day.globalScore) minIndex = i;
              if (p.day.globalScore > points[maxIndex].day.globalScore) maxIndex = i;
            });
            const keyIndices = new Set([minIndex, maxIndex, points.length - 1]);
            return points.map((p, i) => {
              if (!keyIndices.has(i)) return null;
              return (
                <React.Fragment key={i}>
                  <Circle cx={p.x} cy={p.y} r={7} fill="#D9AE52" fillOpacity={0.18} />
                  <Circle cx={p.x} cy={p.y} r={4} fill={ThemeTokens.surfaces.bg} stroke="#D9AE52" strokeWidth={2} />
                </React.Fragment>
              );
            });
          })()}
        </Svg>
      </Animated.View>
    </View>
  );
}
