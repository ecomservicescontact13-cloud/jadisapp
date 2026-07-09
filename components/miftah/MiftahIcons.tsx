import React from "react";
import Svg, { Path, Circle, G } from "react-native-svg";

interface IconProps {
  size?: number;
  color?: string;
}

export function PsychologyIcon({ size = 28, color = "#2C5E4F" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Cerveau stylisé */}
      <Path
        d="M24 8c-8 0-14 6-14 13 0 6 4 10 8 12v6c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-6c4-2 8-6 8-12 0-7-6-13-14-13z"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M18 22c1.5-1 3.5-1 4 0M26 22c1.5-1 3.5-1 4 0"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M21 30c1.5 1 4.5 1 6 0"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {/* Petits éclairs / connexions */}
      <Path
        d="M12 14l-2-3M36 14l2-3M10 28H7M41 28h-3"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.5}
      />
    </Svg>
  );
}

export function FaithIcon({ size = 28, color = "#B0802A" }: IconProps) {
  return (
    <Svg width={size} height={28} viewBox="0 0 48 48" fill="none">
      {/* Lanterne / lumière spirituelle */}
      <Path
        d="M24 6v8M24 34v8M12 24h8M28 24h8"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Circle cx="24" cy="24" r="10" stroke={color} strokeWidth={2.2} />
      <Circle cx="24" cy="24" r="4" fill={color} />
    </Svg>
  );
}

export function CheckCircleIcon({ size = 44, color = "#2C5E4F" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Circle cx="24" cy="24" r="20" fill={`${color}20`} />
      <Circle cx="24" cy="24" r="20" stroke={color} strokeWidth={2} />
      <Path d="M15 24l6 6 12-12" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function KeyIcon({ size = 28, color = "#B0802A" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path
        d="M18 12a10 10 0 1 0 0 20a10 10 0 0 0 8-16L38 22l4-4L30 12a10 10 0 0 0-12 0z"
        fill={color}
      />
      <Path
        d="M34 22l8 6l-3 4l-6-4l-4 5l-4-3l5-6z"
        fill={color}
      />
    </Svg>
  );
}
