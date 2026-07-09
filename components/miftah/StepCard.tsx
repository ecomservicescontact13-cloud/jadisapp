import React from "react";
import { View, Text, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import PressableScale from "../PressableScale";
import { type Lesson } from "../../store/miftahStore";
import { COLORS, SIZES, type StepStatus, type CardPosition } from "../../constants/miftahMap";

interface StepCardProps {
  lesson: Lesson;
  level: number;
  status: StepStatus;
  position: CardPosition;
  centerX: number;
  circleSize: number;
  y: number;
  onPress: () => void;
}

export default React.memo(function StepCard({
  lesson,
  level,
  status,
  position,
  centerX,
  circleSize,
  y,
  onPress,
}: StepCardProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 24);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(level * 100, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(level * 100, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const isLocked = status === "locked";
  const isCurrent = status === "current";
  const width = position === "bottom" ? SIZES.CARD_BOTTOM_WIDTH : SIZES.CARD_SIDE_WIDTH;

  const positionStyle: ViewStyle = {
    position: "absolute",
    top: position === "bottom" ? y + circleSize + SIZES.GAP : y,
    width,
  };

  if (position === "right") {
    positionStyle.left = centerX + circleSize / 2 + SIZES.GAP;
  } else if (position === "left") {
    positionStyle.right = centerX + circleSize / 2 + SIZES.GAP;
  } else {
    positionStyle.left = centerX - width / 2;
  }

  return (
    <Animated.View style={[positionStyle, animStyle]}>
      <PressableScale onPress={onPress} scale={0.97} disabled={isLocked}>
        <View
          style={{
            backgroundColor: isCurrent ? COLORS.currentCardBg : isLocked ? COLORS.lockedCardBg : COLORS.completedCardBg,
            borderRadius: 16,
            padding: position === "bottom" ? 16 : 12,
            borderWidth: 2,
            borderColor: isCurrent ? COLORS.currentCardBorder : COLORS.defaultCardBorder,
            shadowColor: isCurrent ? COLORS.currentCardBorder : COLORS.defaultCardBorder,
            shadowOffset: { width: 4, height: 4 },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 4,
          }}
        >
          {isCurrent && (
            <View
              style={{
                alignSelf: "center",
                backgroundColor: COLORS.badgeBg,
                borderRadius: 12,
                paddingHorizontal: 10,
                paddingVertical: 4,
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 10,
                  color: COLORS.badgeText,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                En cours
              </Text>
            </View>
          )}
          {!isCurrent && !isLocked && (
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 10,
                color: COLORS.levelText,
                textTransform: "uppercase",
                letterSpacing: 0.8,
                marginBottom: 2,
              }}
            >
              Level {level + 1}
            </Text>
          )}
          <Text
            style={{
              fontFamily: "MerriweatherSemiBold",
              fontSize: position === "bottom" ? 18 : 14,
              color: isCurrent ? COLORS.titleCurrent : COLORS.titleDefault,
              lineHeight: position === "bottom" ? 22 : 18,
            }}
          >
            {lesson.title}
          </Text>
        </View>
      </PressableScale>
    </Animated.View>
  );
});
