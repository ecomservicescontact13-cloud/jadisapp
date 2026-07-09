import React from "react";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "../../constants/miftahMap";

interface MapPathSvgProps {
  contentWidth: number;
  totalHeight: number;
  pathD: string;
}

export default React.memo(function MapPathSvg({ contentWidth, totalHeight, pathD }: MapPathSvgProps) {
  return (
    <Svg
      width={contentWidth}
      height={totalHeight}
      style={{ position: "absolute", top: 0, left: 0, zIndex: 0 }}
    >
      <Path
        d={pathD}
        fill="none"
        stroke={COLORS.pathStroke}
        strokeWidth={4}
        strokeDasharray="10,10"
      />
    </Svg>
  );
});
