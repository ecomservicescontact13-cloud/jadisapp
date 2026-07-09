import React from "react";
import { View, Dimensions } from "react-native";
import Svg, { Rect, Defs, Pattern, Circle } from "react-native-svg";

const { width: W, height: H } = Dimensions.get("window");

/**
 * NoiseTexture — Grain organique très subtil sur le fond
 *
 * Donne de la matière au crème sans être visible de près.
 */
export default function NoiseTexture() {
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        opacity: 0.35,
      }}
    >
      <Svg width={W} height={H}>
        <Defs>
          <Pattern id="noise" width="20" height="20" patternUnits="userSpaceOnUse">
            <Circle cx="3" cy="5" r="0.7" fill="#1B4332" opacity={0.12} />
            <Circle cx="12" cy="14" r="0.5" fill="#1B4332" opacity={0.08} />
            <Circle cx="17" cy="3" r="0.6" fill="#9B2335" opacity={0.05} />
            <Circle cx="8" cy="18" r="0.4" fill="#D4A574" opacity={0.06} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#noise)" />
      </Svg>
    </View>
  );
}
