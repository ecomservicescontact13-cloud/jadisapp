import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import { useTokens } from "../design/useTokens";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export default function ScoreRing({ score, size = 72, strokeWidth = 7 }: ScoreRingProps) {
  const ThemeTokens = useTokens();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score)) / 100;
  const strokeDashoffset = circumference * (1 - progress);

  const isHigh = score >= 65;
  const isMid = score >= 40;
  const accent = isHigh
    ? ThemeTokens.colors.jade[500]
    : isMid
    ? ThemeTokens.colors.gold[500]
    : ThemeTokens.colors.rose[500];

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="scoreRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={accent} />
            <Stop offset="100%" stopColor={isHigh ? ThemeTokens.colors.jade[300] : isMid ? ThemeTokens.colors.gold[300] : ThemeTokens.colors.rose[200]} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ThemeTokens.colors.cream[200]}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#scoreRingGradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
        />
      </Svg>
      <View style={{ position: "absolute", alignItems: "center" }}>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: size < 100 ? 20 : 36,
            color: ThemeTokens.text.primary,
          }}
        >
          {score}
        </Text>
        <Text
          style={{
            fontFamily: "InterBold",
            fontSize: size < 100 ? 8 : 11,
            color: ThemeTokens.text.muted,
            textTransform: "uppercase",
            letterSpacing: 1.5,
          }}
        >
          score
        </Text>
      </View>
    </View>
  );
}
