import React from "react";
import Svg, { Path, Circle } from "react-native-svg";
import { IconColorProps } from "./types";

export function LeafIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.6;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 21c0-8-4-14-9-16 6 0 12 5 13 13-2-1-3.5-1-4 3z" fill={baseColor} />
      <Path d="M12 21c0-8 4-14 9-16-6 0-12 5-13 13 2-1 3.5-1 4 3z" fill={baseColor} opacity={0.7} />
    </Svg>
  );
}

export function DropletIcon({ size }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3c0 0-7 7.5-7 12a7 7 0 0 0 14 0c0-4.5-7-12-7-12z" fill="#3B82F6" />
      <Path d="M10 10c1.5-1 3.5-1 4 0" stroke="white" strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
    </Svg>
  );
}

export function FlowerIcon({ size, baseColor, accentColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 7a5 5 0 0 1 5-5 5 5 0 0 1-5 5zm0 0a5 5 0 0 0-5-5 5 5 0 0 0 5 5zm0 0a5 5 0 0 1 5 5 5 5 0 0 1-5-5zm0 0a5 5 0 0 0-5 5 5 5 0 0 0 5-5z" fill={accentColor} />
      <Circle cx="12" cy="12" r="3" fill={baseColor} />
      <Path d="M12 15v7" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function SproutIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M7 20h10M9 20c0-4 2-8 6-10M15 20c0-3-1-6-4-8" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
      <Path d="M12 10c3-3 7-3 9-1-1 4-5 5-9 1z" fill={baseColor} />
    </Svg>
  );
}

export function LocalFloristIcon({ size, baseColor, accentColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="3" fill={accentColor} />
      <Circle cx="8" cy="12" r="3" fill={baseColor} opacity={0.7} />
      <Circle cx="16" cy="12" r="3" fill={baseColor} opacity={0.7} />
      <Circle cx="12" cy="16" r="3" fill={accentColor} opacity={0.7} />
      <Circle cx="12" cy="12" r="2" fill={baseColor} />
      <Path d="M12 18v4" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function FlameIcon({ size, accentColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21c4 0 6.5-3 6.5-6.5 0-3-2-5.5-3.5-7.5C14 9 13.5 7 13.5 5c-1.5 1.5-3 4-3.5 5.5C8.5 12.5 6.5 15 6.5 17.5 6.5 20 9 21 12 21z"
        fill={accentColor}
        fillOpacity={0.8}
      />
      <Path
        d="M12 18c1.5 0 2.5-1.2 2.5-2.8 0-1.5-1-2.7-1.8-3.7-.5.8-1.2 1.5-1.7 2-.5.5-1 1.3-1 2.2 0 1.4 1 2.3 2 2.3z"
        fill={goldColor}
      />
    </Svg>
  );
}
