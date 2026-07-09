import React from "react";
import Svg, { Path, Circle } from "react-native-svg";
import { IconColorProps } from "./types";

export function PeaceIcon({ size, baseColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill={baseColor} opacity={0.2} />
      <Circle cx="12" cy="12" r="10" stroke={baseColor} strokeWidth={1.5} />
      <Circle cx="9" cy="10" r="1.2" fill={baseColor} />
      <Circle cx="15" cy="10" r="1.2" fill={baseColor} />
      <Path d="M8 15c2 2 6 2 8 0" stroke={baseColor} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function NeutralIcon({ size }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill="#E7E5E4" />
      <Circle cx="9" cy="10" r="1.2" fill="#78716C" />
      <Circle cx="15" cy="10" r="1.2" fill="#78716C" />
      <Path d="M9 16h6" stroke="#78716C" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function SadIcon({ size }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill="#D6D3D1" />
      <Circle cx="9" cy="10" r="1.2" fill="#78716C" />
      <Circle cx="15" cy="10" r="1.2" fill="#78716C" />
      <Path d="M9 17c2-2 4-2 6 0" stroke="#78716C" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function RestlessIcon({ size, accentColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill={accentColor} opacity={0.25} />
      <Circle cx="12" cy="12" r="10" stroke={accentColor} strokeWidth={1.5} />
      <Circle cx="9" cy="10" r="1.2" fill={accentColor} />
      <Circle cx="15" cy="10" r="1.2" fill={accentColor} />
      <Path d="M8 16l2-1.5 2 1.5 2-1.5 2 1.5" stroke={accentColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function JoyfulIcon({ size, goldColor }: IconColorProps) {
  const s = size * 0.58;
  return (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill={goldColor} opacity={0.3} />
      <Circle cx="12" cy="12" r="10" stroke={goldColor} strokeWidth={1.5} />
      <Path d="M7 10c1-1 3-1 3 0M14 10c1-1 3-1 3 0" stroke={goldColor} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M8 15c2 2.5 6 2.5 8 0" stroke={goldColor} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}
