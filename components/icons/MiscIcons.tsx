import React from "react";
import Svg, { Path, Circle } from "react-native-svg";
import { IconColorProps } from "./types";

export function ExploreIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.6;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={baseColor} strokeWidth={2} />
      <Path d="M12 7v5l3 3" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
      <Circle cx="12" cy="12" r="2" fill={baseColor} />
    </Svg>
  );
}

export function PrayerIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill={baseColor} />
      <Path d="M7 21V13c0-1.5 1-2.5 2.5-2.5h5C16 10.5 17 11.5 17 13v8" stroke={baseColor} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M7 13c-1.5 0-2.5 1-2.5 2.5V21M17 13c1.5 0 2.5 1 2.5 2.5V21" stroke={baseColor} strokeWidth={1.6} strokeLinecap="round" />
      <Path d="M9 21v-4.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V21" stroke={goldColor} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

export function HeartIcon({ size, accentColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={accentColor}
      />
    </Svg>
  );
}

export function MoonIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill={baseColor} />
    </Svg>
  );
}

export function SunIcon({ size, accentColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="4" fill={accentColor} />
      <Path
        d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        stroke={accentColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BookIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5z" fill={baseColor} />
      <Path d="M12 4v16M7 7h4M7 11h4M15 7h2M15 11h2" stroke="white" strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />
    </Svg>
  );
}

export function BookOpenIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 5h6c1.7 0 3 1.3 3 3v12c0-1.1-.9-2-2-2H2V5z"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={baseColor}
        fillOpacity={0.15}
      />
      <Path
        d="M22 5h-6c-1.7 0-3 1.3-3 3v12c0-1.1.9-2 2-2h7V5z"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={baseColor}
        fillOpacity={0.08}
      />
      <Path d="M12 8v12" stroke={baseColor} strokeWidth={1.2} strokeLinecap="round" />
    </Svg>
  );
}

export function CheckCircleIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill={baseColor} />
      <Path d="M8 12l3 3 5-6" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CircleIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={baseColor} strokeWidth={2} />
    </Svg>
  );
}

export function CalendarIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h16v14H4z" fill={baseColor} opacity={0.2} />
      <Path d="M4 6h16v14H4z" stroke={baseColor} strokeWidth={2} />
      <Path d="M16 2v4M8 2v4M4 10h16" stroke={baseColor} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function EarIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 12c0-4 3-7 7-7s7 3 7 7c0 2-1 3.5-2.5 4.5S15 18 15 19.5"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="12" r="2" fill={baseColor} />
    </Svg>
  );
}

export function BowIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill={baseColor} />
      <Path d="M7 20v-6c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v6" stroke={baseColor} strokeWidth={1.6} strokeLinecap="round" />
      <Path d="M9 14l-2-3M15 14l2-3" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
    </Svg>
  );
}

export function ScaleIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3v14" stroke={baseColor} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M5 8h14" stroke={baseColor} strokeWidth={1.6} strokeLinecap="round" />
      <Path d="M5 8c0 3-1 6-3 8M5 8c0 3 1 6 3 8" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M19 8c0 3-1 6-3 8M19 8c0 3 1 6 3 8" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
      <Circle cx="12" cy="19" r="2" fill={goldColor} />
    </Svg>
  );
}

export function HandsIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 14l-3 3c-1 1-1 2.5 0 3.5s2.5 1 3.5 0l4-4"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 14l3 3c1 1 1 2.5 0 3.5s-2.5 1-3.5 0l-4-4"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M12 4v8M9 7l3-3 3 3" stroke={goldColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ParentsIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="8" cy="7" r="2.5" stroke={baseColor} strokeWidth={1.5} />
      <Circle cx="16" cy="7" r="2.5" stroke={baseColor} strokeWidth={1.5} />
      <Path d="M4 20c0-2.5 2-4 4-4s4 1.5 4 4" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M12 20c0-2.5 2-4 4-4s4 1.5 4 4" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M12 12v4" stroke={goldColor} strokeWidth={1.4} strokeLinecap="round" />
    </Svg>
  );
}

export function StarIcon({ size, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2l2.5 6.5L21 9.5l-5 4.5 1.5 6.5L12 16l-5.5 4.5L8 14 3 9.5l6.5-1L12 2z" fill={goldColor} fillOpacity={0.85} />
    </Svg>
  );
}

export function SilenceIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 10c0-3 3.5-5.5 7.5-5.5h1C16.5 4.5 20 7 20 10" stroke={baseColor} strokeWidth={1.6} strokeLinecap="round" />
      <Path d="M8 10v6M12 10v8M16 10v6" stroke={baseColor} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M6 20h12" stroke={baseColor} strokeWidth={1.4} strokeLinecap="round" />
    </Svg>
  );
}

export function HandIcon({ size, baseColor, goldColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3v10M9 6v8M15 6v8M6 9v6c0 3 2.5 6 6 6s6-3 6-6V9"
        stroke={baseColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="19" r="1.5" fill={goldColor} />
    </Svg>
  );
}

export function CollectionsIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" fill={baseColor} />
    </Svg>
  );
}

export function FallbackIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.55;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" fill={baseColor} />
    </Svg>
  );
}
