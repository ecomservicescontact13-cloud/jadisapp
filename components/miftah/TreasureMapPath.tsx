import React from "react";
import { View, useWindowDimensions } from "react-native";
import { type Lesson } from "../../store/miftahStore";
import { useTreasureMapLayout } from "../../hooks/useTreasureMapLayout";
import { SIZES, type StepStatus, type CardPosition } from "../../constants/miftahMap";
import MapPathSvg from "./MapPathSvg";
import StepCircle from "./StepCircle";
import StepCard from "./StepCard";
import FinalCard from "./FinalCard";
import MapMascot from "./MapMascot";

interface TreasureMapPathProps {
  lessons: Lesson[];
  currentIndex: number;
  getLessonStatus?: (lessonId: string) => "locked" | "available" | "read" | "completed";
  onLessonPress: (lessonId: string, locked: boolean) => void;
}

export default function TreasureMapPath({ lessons, currentIndex, getLessonStatus, onLessonPress }: TreasureMapPathProps) {
  const { width } = useWindowDimensions();
  const { contentWidth, centerX, totalHeight, pathD } = useTreasureMapLayout(width, lessons.length);

  return (
    <View style={{ width: contentWidth, height: totalHeight, alignSelf: "center" }}>
      <MapPathSvg contentWidth={contentWidth} totalHeight={totalHeight} pathD={pathD} />

      {lessons.map((lesson, index) => {
        let status: StepStatus;
        if (index < currentIndex) {
          status = "past";
        } else if (index === currentIndex) {
          const lessonStatus = getLessonStatus ? getLessonStatus(lesson.id) : "available";
          status = lessonStatus === "locked" ? "locked" : "current";
        } else {
          status = "locked";
        }

        const y = index * SIZES.STEP_HEIGHT + 70;
        const circleSize = status === "current" ? SIZES.CIRCLE_CURRENT : SIZES.CIRCLE_PAST_LOCKED;
        let position: CardPosition = index % 2 === 0 ? "right" : "left";
        if (status === "current") position = "bottom";

        return (
          <React.Fragment key={lesson.id}>
            <View
              style={{
                position: "absolute",
                top: y,
                left: centerX - circleSize / 2,
                width: circleSize,
                height: circleSize,
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
              }}
            >
              <StepCircle status={status} index={index} />
            </View>
            <StepCard
              lesson={lesson}
              level={index}
              status={status}
              position={position}
              centerX={centerX}
              circleSize={circleSize}
              y={y}
              onPress={() => onLessonPress(lesson.id, status === "locked")}
            />
          </React.Fragment>
        );
      })}

      <View style={{ position: "absolute", top: lessons.length * SIZES.STEP_HEIGHT + 30, width: contentWidth }}>
        <MapMascot />
      </View>

      <View style={{ position: "absolute", top: lessons.length * SIZES.STEP_HEIGHT + 150, width: contentWidth }}>
        <FinalCard />
      </View>
    </View>
  );
}
