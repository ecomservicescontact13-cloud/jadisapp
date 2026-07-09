import React from "react";
import Svg, { Path, Circle } from "react-native-svg";
import { IconColorProps } from "./types";

export function TodayIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 5h16v14H4z" stroke={baseColor} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M16 2v4M8 2v4M4 10h16" stroke={baseColor} strokeWidth={1.8} strokeLinecap="round" />
      <Circle cx="12" cy="15" r="2.5" fill={goldColor} />
    </Svg>
  );
}

export function RefletIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 6c0-2.2 1.8-4 4-4h4c2.2 0 4 1.8 4 4v12c0 2.2-1.8 4-4 4h-4c-2.2 0-4-1.8-4-4V6z"
        stroke={baseColor}
        strokeWidth={1.8}
      />
      <Circle cx="12" cy="10" r="2.5" fill={baseColor} />
      <Path d="M9 15c1.5 1.5 4.5 1.5 6 0" stroke={baseColor} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M7 21c2-2 8-2 10 0" stroke={goldColor} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function MiftahIcon({ size, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="7" cy="9" r="4" stroke={goldColor} strokeWidth={1.8} />
      <Path d="M10 12l7 7" stroke={goldColor} strokeWidth={1.8} strokeLinecap="round" />
      <Path
        d="M15 17h4.5a1.5 1.5 0 0 0 1.5-1.5v-1a1.5 1.5 0 0 0-1.5-1.5H17"
        stroke={goldColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function JardinIcon({ size, baseColor, accentColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 20h16" stroke={baseColor} strokeWidth={1.8} strokeLinecap="round" />
      <Path
        d="M5 20V10c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v10"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13 20V8c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v12"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8 8V5M8 5c-1.5 0-2.5-1-2.5-2.5M8 5c1.5 0 2.5-1 2.5-2.5M16 6V4M16 4c-1 0-1.5-.8-1.5-1.5M16 4c1 0 1.5-.8 1.5-1.5"
        stroke={accentColor}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CommunityIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="2.8" stroke={baseColor} strokeWidth={1.6} />
      <Circle cx="7" cy="10" r="2.2" stroke={baseColor} strokeWidth={1.5} />
      <Circle cx="17" cy="10" r="2.2" stroke={baseColor} strokeWidth={1.5} />
      <Path d="M4 20c0-2.5 2-4 4-4h8c2 0 4 1.5 4 4" stroke={baseColor} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function ProfilIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.62;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="10" r="4" fill={baseColor} />
      <Path d="M5 20c1.5-3.5 10.5-3.5 14 0" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}
