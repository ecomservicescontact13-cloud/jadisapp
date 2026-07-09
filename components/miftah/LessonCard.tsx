import React from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { PsychologyIcon, FaithIcon, CheckCircleIcon } from "./MiftahIcons";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import PressableScale from "../PressableScale";
import GlassCard from "../GlassCard";
import {
  type Lesson,
  type LessonCategory,
} from "../../store/miftahStore";

interface LessonCardProps {
  lesson: Lesson;
  status: "locked" | "available" | "read" | "completed";
  onPress: () => void;
  index?: number;
}

const CATEGORY_LABELS: Record<LessonCategory, string> = {
  psychology: "Psychologie",
  islamic: "Islamique",
};



export default function LessonCard({
  lesson,
  status,
  onPress,
  index = 0,
}: LessonCardProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const isCompleted = status === "completed";
  const isRead = status === "read";

  const scale = useSharedValue(reducedMotion ? 1 : 0.92);
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 24);

  React.useEffect(() => {
    if (reducedMotion) return;
    const delay = 300 + index * 100;
    scale.value = withDelay(delay, withSpring(1, { stiffness: 280, damping: 24 }));
    opacity.value = withDelay(delay, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(delay, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const categoryColor =
    lesson.category === "islamic"
      ? ThemeTokens.colors.gold[500]
      : ThemeTokens.colors.jade[500];

  return (
    <Animated.View style={animatedStyle}>
      <PressableScale onPress={onPress} scale={0.97} disabled={status === "locked"}>
        <GlassCard
          style={{
            borderRadius: 28,
            borderWidth: 2,
            borderColor: isCompleted
              ? "rgba(212, 175, 55, 0.35)"
              : "rgba(255, 255, 255, 0.6)",
            shadowColor: isCompleted ? "#B0802A" : "#1A1A1A",
            shadowOffset: { width: 0, height: isCompleted ? 8 : 6 },
            shadowOpacity: isCompleted ? 0.15 : 0.06,
            shadowRadius: isCompleted ? 28 : 20,
            elevation: isCompleted ? 8 : 4,
          }}
          contentStyle={{ padding: 22 }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 18,
            }}
          >
            <View
              style={{
                backgroundColor: `${categoryColor}15`,
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: `${categoryColor}30`,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 10,
                  letterSpacing: 0.8,
                  color: categoryColor,
                  textTransform: "uppercase",
                }}
              >
                {CATEGORY_LABELS[lesson.category]}
              </Text>
            </View>

            {isCompleted ? (
              <CheckCircleIcon size={44} color={ThemeTokens.colors.gold[500]} />
            ) : isRead ? (
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  backgroundColor: `${ThemeTokens.colors.gold[500]}15`,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: `${ThemeTokens.colors.gold[500]}30`,
                }}
              >
                {lesson.category === "islamic" ? (
                  <FaithIcon size={26} color={ThemeTokens.colors.gold[500]} />
                ) : (
                  <PsychologyIcon size={26} color={ThemeTokens.colors.gold[500]} />
                )}
              </View>
            ) : (
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  backgroundColor: `${categoryColor}12`,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {lesson.category === "islamic" ? (
                  <FaithIcon size={26} color={categoryColor} />
                ) : (
                  <PsychologyIcon size={26} color={categoryColor} />
                )}
              </View>
            )}
          </View>

          <Text
            style={{
              fontFamily: "MerriweatherSemiBold",
              fontSize: 24,
              color: ThemeTokens.colors.ink[900],
              marginBottom: 8,
              lineHeight: 28,
            }}
          >
            {lesson.title}
          </Text>

          <Text
            style={{
              fontFamily: "InterRegular",
              fontSize: 14,
              color: ThemeTokens.colors.ink[500],
              lineHeight: 21,
              marginBottom: 20,
            }}
          >
            {lesson.subtitle}
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "InterMedium",
                fontSize: 12,
                color: ThemeTokens.colors.ink[400],
              }}
            >
              {lesson.durationMinutes} min · {lesson.quiz.length} questions
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: isCompleted
                  ? `${ThemeTokens.colors.gold[500]}15`
                  : ThemeTokens.colors.ink[50],
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: isCompleted
                  ? `${ThemeTokens.colors.gold[500]}30`
                  : "transparent",
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  backgroundColor: isCompleted
                    ? ThemeTokens.colors.gold[500]
                    : ThemeTokens.colors.gold[400],
                  transform: [{ rotate: "45deg" }],
                  marginRight: 6,
                }}
              />
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 12,
                  color: isCompleted
                    ? ThemeTokens.colors.gold[700]
                    : ThemeTokens.colors.ink[600],
                }}
              >
                {isCompleted ? `${lesson.keyReward} gagnées` : `+${lesson.keyReward}`}
              </Text>
            </View>
          </View>
        </GlassCard>
      </PressableScale>
    </Animated.View>
  );
}
