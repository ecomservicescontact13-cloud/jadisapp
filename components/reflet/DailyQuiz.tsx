import React from "react";
import { View, Text, Pressable, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";

import JadeIcon from "../JadeIcon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  useRefletStore,
  type RefletQuestion,
} from "../../store/refletStore";

interface DailyQuizProps {
  onComplete?: () => void;
}

export default function DailyQuiz({
  onComplete,
}: DailyQuizProps) {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();
  const {
    getDailyQuizForDate,
    answerDailyQuestion,
    hasAnsweredDailyQuiz,
    dailyAnswers,
  } = useRefletStore();

  const today = React.useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
  }, []);

  const questions = React.useMemo(() => getDailyQuizForDate(today), [getDailyQuizForDate, today]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isCompleted, setIsCompleted] = React.useState(hasAnsweredDailyQuiz(today));

  React.useEffect(() => {
    setIsCompleted(hasAnsweredDailyQuiz(today));
  }, [dailyAnswers, hasAnsweredDailyQuiz, today]);

  const handleAnswer = (optionIndex: number) => {
    const question = questions[currentIndex];
    answerDailyQuestion(question.id, optionIndex);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsCompleted(true);
      onComplete?.();
    }
  };

  if (isCompleted) {
    return (
      <View style={{ alignItems: "center", paddingVertical: 12 }}>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: `${ThemeTokens.colors.jade[400]}20`,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16,
            borderWidth: 1.5,
            borderColor: ThemeTokens.colors.jade[300],
          }}
        >
          <JadeIcon variant="checkCircle" size={32} color={ThemeTokens.colors.jade[600]} />
        </View>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 24,
            color: ThemeTokens.text.onLight,
            textAlign: "center",
          }}
        >
          Merci pour ton reflet du jour
        </Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: ThemeTokens.text.muted,
            textAlign: "center",
            marginTop: 8,
            lineHeight: 19,
          }}
        >
          Reviens demain pour un nouveau questionnaire.
        </Text>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 10,
            letterSpacing: 1.2,
            color: ThemeTokens.colors.gold[600],
            textTransform: "uppercase",
          }}
        >
          Question {currentIndex + 1} / {questions.length}
        </Text>
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 10,
            color: ThemeTokens.text.muted,
          }}
        >
          Quiz du jour
        </Text>
      </View>

      <View
        style={{
          height: 5,
          backgroundColor: ThemeTokens.colors.cream[200],
          borderRadius: 3,
          marginBottom: 24,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: ThemeTokens.colors.gold[400],
            borderRadius: 3,
          }}
        />
      </View>

      <Text
        style={{
          fontFamily: "MerriweatherSemiBold",
          fontSize: width < 360 ? 22 : 26,
          color: ThemeTokens.text.onLight,
          lineHeight: width < 360 ? 28 : 34,
          marginBottom: 24,
        }}
      >
        {currentQuestion.text}
      </Text>

      <View style={{ gap: 10 }}>
        {currentQuestion.options.map((option, index) => (
          <QuizOption
            key={index}
            label={option.label}
            index={index}
            onPress={() => handleAnswer(index)}
            reducedMotion={reducedMotion}
          />
        ))}
      </View>
    </View>
  );
}

function QuizOption({
  label,
  index,
  onPress,
  reducedMotion,
}: {
  label: string;
  index: number;
  onPress: () => void;
  reducedMotion: boolean;
}) {
  const ThemeTokens = useTokens();
  const scale = useSharedValue(1);
  const progress = useSharedValue(0);

  const bgStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [ThemeTokens.colors.cream[50], `${ThemeTokens.colors.gold[300]}40`]
    ),
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [ThemeTokens.colors.cream[200], ThemeTokens.colors.gold[400]]
    ),
  }));

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) {
          scale.value = withSpring(0.98, { stiffness: 400, damping: 30 });
          progress.value = withTiming(1, { duration: 150 });
        }
      }}
      onPressOut={() => {
        if (!reducedMotion) {
          scale.value = withSpring(1, { stiffness: 400, damping: 30 });
          progress.value = withTiming(0, { duration: 200 });
        }
        onPress();
      }}
    >
      <Animated.View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            padding: 16,
            borderRadius: 18,
            borderWidth: 1.5,
            gap: 12,
            transform: [{ scale: scale.value }],
          },
          bgStyle,
        ]}
      >
        <View
          style={{
            width: 28,
            height: 28,
            borderRadius: 10,
            backgroundColor: ThemeTokens.colors.cream[100],
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: ThemeTokens.colors.cream[200],
          }}
        >
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              color: ThemeTokens.colors.jade[600],
            }}
          >
            {String.fromCharCode(65 + index)}
          </Text>
        </View>
        <Text
          style={{
            flex: 1,
            fontFamily: "InterMedium",
            fontSize: 14,
            color: ThemeTokens.text.onLight,
            lineHeight: 20,
          }}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
