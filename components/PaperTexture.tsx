import React from "react";
import { View, Dimensions } from "react-native";
import Svg, { Rect, Defs, Pattern, Circle } from "react-native-svg";

const { width: W, height: H } = Dimensions.get("window");

/**
 * PaperTexture — Texture fine de papier/carton premium
 *
 * Grain très subtil qui donne de la matière au fond crème
 * sans le rendre bruyant.
 */
export default function PaperTexture() {
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        opacity: 0.45,
      }}
    >
      <Svg width={W} height={H}>
        <Defs>
          <Pattern id="paperGrain" width="12" height="12" patternUnits="userSpaceOnUse">
            <Circle cx="1.5" cy="2.5" r="0.4" fill="#1B4332" opacity={0.06} />
            <Circle cx="6.5" cy="7.5" r="0.35" fill="#1B4332" opacity={0.04} />
            <Circle cx="10" cy="3" r="0.3" fill="#235A47" opacity={0.05} />
            <Circle cx="4" cy="10" r="0.25" fill="#D4A574" opacity={0.04} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#paperGrain)" />
      </Svg>
    </View>
  );
}
