import React from "react";
import { SIZES } from "../constants/miftahMap";

export interface TreasureMapLayout {
  contentWidth: number;
  centerX: number;
  offset: number;
  totalHeight: number;
  pathD: string;
}

export function useTreasureMapLayout(width: number, lessonCount: number): TreasureMapLayout {
  const contentWidth = Math.min(width - 32, SIZES.MAX_CONTENT_WIDTH);
  const centerX = contentWidth / 2;
  const offset = Math.min(50, centerX - 70);
  const totalHeight = lessonCount * SIZES.STEP_HEIGHT + 420;

  const pathD = React.useMemo(() => {
    let d = `M ${centerX},0`;
    for (let i = 1; i <= lessonCount + 1; i++) {
      const y = i * SIZES.STEP_HEIGHT;
      const qx = i % 2 === 1 ? centerX + offset : centerX - offset;
      d += ` Q ${qx},${y - SIZES.STEP_HEIGHT / 2} ${centerX},${y}`;
    }
    return d;
  }, [centerX, offset, lessonCount]);

  return {
    contentWidth,
    centerX,
    offset,
    totalHeight,
    pathD,
  };
}
