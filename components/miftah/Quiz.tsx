import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
  withRepeat,
  withDelay,
  runOnJS,
} from "react-native-reanimated";
import Svg, { Path, Circle } from "react-native-svg";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import PressableScale from "../PressableScale";
import {
  type QuizQuestion,
  type Lesson,
  useMiftahStore,
} from "../../store/miftahStore";

interface QuizProps {
  lesson: Lesson;
  onComplete: () => void;
}

function CheckCircle({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={2} />
      <Path d="M8 12l3 3 5-6" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function CrossCircle({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={2} />
      <Path d="M9 9l6 6M15 9l-6 6" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
    </Svg>
  );
}

function LetterBadge({ letter, active, state }: { letter: string; active: boolean; state: "default" | "correct" | "wrong" }) {
  const ThemeTokens = useTokens();

  const bgColor =
    state === "correct"
      ? "rgba(99, 140, 114, 0.25)"
      : state === "wrong"
      ? "rgba(155, 35, 53, 0.2)"
      : active
      ? "rgba(212, 175, 55, 0.2)"
      : "rgba(28, 28, 26, 0.06)";

  const textColor =
    state === "correct"
      ? ThemeTokens.colors.jade[700]
      : state === "wrong"
      ? ThemeTokens.colors.rose[700]
      : active
      ? ThemeTokens.colors.gold[700]
      : ThemeTokens.colors.ink[500];

  return (
    <View
      style={{
        width: 32,
        height: 32,
        borderRadius: 12,
        backgroundColor: bgColor,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 14,
      }}
    >
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: 13,
          color: textColor,
        }}
      >
        {letter}
      </Text>
    </View>
  );
}

function OptionButton({
  label,
  letter,
  selected,
  disabled,
  state,
  onPress,
}: {
  label: string;
  letter: string;
  selected: boolean;
  disabled: boolean;
  state: "default" | "correct" | "wrong";
  onPress: () => void;
}) {
  const ThemeTokens = useTokens();

  const borderColor =
    state === "correct"
      ? ThemeTokens.colors.jade[400]
      : state === "wrong"
      ? ThemeTokens.colors.rose[500]
      : selected
      ? ThemeTokens.colors.gold[400]
      : "rgba(247, 244, 236, 0.12)";

  const textColor =
    state === "correct"
      ? ThemeTokens.colors.jade[100]
      : state === "wrong"
      ? ThemeTokens.colors.rose[100]
      : selected
      ? ThemeTokens.colors.gold[100]
      : ThemeTokens.text.onDark;

  return (
    <PressableScale onPress={onPress} scale={0.98} disabled={disabled}>
      <View
        style={{
          backgroundColor:
            state === "correct"
              ? "rgba(99, 140, 114, 0.2)"
              : state === "wrong"
              ? "rgba(155, 35, 53, 0.15)"
              : selected
              ? "rgba(212, 175, 55, 0.15)"
              : "rgba(255, 255, 255, 0.05)",
          borderColor,
          borderWidth: 1.5,
          borderRadius: 18,
          padding: 16,
          marginBottom: 12,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <LetterBadge letter={letter} active={selected} state={state} />
        <Text
          style={{
            flex: 1,
            fontFamily: "InterRegular",
            fontSize: 14,
            color: textColor,
            lineHeight: 21,
          }}
        >
          {label}
        </Text>
        {state === "correct" && (
          <CheckCircle size={22} color={ThemeTokens.colors.jade[300]} />
        )}
        {state === "wrong" && (
          <CrossCircle size={22} color={ThemeTokens.colors.rose[500]} />
        )}
      </View>
    </PressableScale>
  );
}

function ResultView({
  passed,
  score,
  maxScore,
  keysEarned,
  onComplete,
}: {
  passed: boolean;
  score: number;
  maxScore: number;
  keysEarned: number;
  onComplete: () => void;
}) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();

  const scale = useSharedValue(reducedMotion ? 1 : 0.8);
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const glow = useSharedValue(0);

  React.useEffect(() => {
    if (reducedMotion) return;
    scale.value = withDelay(100, withSpring(1, { stiffness: 260, damping: 20 }));
    opacity.value = withDelay(100, withSpring(1, { stiffness: 260, damping: 20 }));
    if (passed) {
      glow.value = withRepeat(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      );
    }
  }, []);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + glow.value * 0.3,
    transform: [{ scale: 1 + glow.value * 0.1 }],
  }));

  return (
    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 20 }}>
      <Animated.View
        style={[
          {
            backgroundColor: ThemeTokens.surfaces.card,
            borderRadius: 32,
            padding: 32,
            borderWidth: 2,
            borderColor: passed
              ? "rgba(212, 175, 55, 0.35)"
              : "rgba(247, 244, 236, 0.1)",
            alignItems: "center",
            overflow: "hidden",
          },
          cardStyle,
        ]}
      >
        {passed && (
          <Animated.View
            style={[
              {
                position: "absolute",
                width: 200,
                height: 200,
                borderRadius: 100,
                backgroundColor: ThemeTokens.colors.gold[500],
              },
              glowStyle,
            ]}
          />
        )}

        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 28,
            backgroundColor: passed
              ? "rgba(212, 175, 55, 0.2)"
              : "rgba(155, 35, 53, 0.15)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
            borderWidth: 1,
            borderColor: passed
              ? "rgba(212, 175, 55, 0.3)"
              : "rgba(155, 35, 53, 0.25)",
            zIndex: 1,
          }}
        >
          {passed ? (
            <CheckCircle size={40} color={ThemeTokens.colors.gold[300]} />
          ) : (
            <CrossCircle size={40} color={ThemeTokens.colors.rose[500]} />
          )}
        </View>

        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 30,
            color: ThemeTokens.text.onDark,
            marginBottom: 10,
            textAlign: "center",
            zIndex: 1,
          }}
        >
          {passed ? "Quiz réussi !" : "Pas tout à fait"}
        </Text>

        <Text
          style={{
            fontFamily: "InterRegular",
            fontSize: 14,
            color: "rgba(247, 244, 236, 0.7)",
            textAlign: "center",
            lineHeight: 21,
            marginBottom: 24,
            zIndex: 1,
          }}
        >
          {passed
            ? `Tu as obtenu ${score}/${maxScore}. Tu gagnes ${keysEarned} clés.`
            : `Tu as obtenu ${score}/${maxScore}. Il faut un score parfait pour débloquer les clés et la suite. Relis la leçon et réessaie.`}
        </Text>

        {passed && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "rgba(212, 175, 55, 0.15)",
              paddingHorizontal: 18,
              paddingVertical: 10,
              borderRadius: 16,
              marginBottom: 28,
              borderWidth: 1,
              borderColor: "rgba(212, 175, 55, 0.25)",
              zIndex: 1,
            }}
          >
            <View
              style={{
                width: 14,
                height: 14,
                borderRadius: 4,
                backgroundColor: ThemeTokens.colors.gold[400],
                transform: [{ rotate: "45deg" }],
                marginRight: 8,
              }}
            />
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 16,
                color: ThemeTokens.colors.gold[300],
              }}
            >
              +{keysEarned} clés
            </Text>
          </View>
        )}

        <PressableScale onPress={onComplete} scale={0.97}>
          <View
            style={{
              backgroundColor: passed
                ? ThemeTokens.colors.gold[500]
                : ThemeTokens.colors.jade[600],
              paddingHorizontal: 32,
              paddingVertical: 16,
              borderRadius: 18,
              zIndex: 1,
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 15,
                color: ThemeTokens.text.onDark,
              }}
            >
              {passed ? "Continuer" : "Retourner à la leçon"}
            </Text>
          </View>
        </PressableScale>
      </Animated.View>
    </View>
  );
}

export default function Quiz({ lesson, onComplete }: QuizProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const completeQuiz = useMiftahStore((s) => s.completeQuiz);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [keysEarned, setKeysEarned] = useState(0);

  const progress = ((currentIndex + (answered ? 1 : 0)) / lesson.quiz.length) * 100;
  const currentQuestion = lesson.quiz[currentIndex];

  const letters = ["A", "B", "C", "D"];

  const handleSelect = useCallback(
    (index: number) => {
      if (answered) return;
      setSelectedIndex(index);
      setAnswered(true);

      const isCorrect = index === currentQuestion.correctIndex;
      if (isCorrect) {
        setScore((s) => s + 1);
      }

      setTimeout(() => {
        if (currentIndex < lesson.quiz.length - 1) {
          setCurrentIndex((i) => i + 1);
          setSelectedIndex(null);
          setAnswered(false);
        } else {
          const finalScore = score + (isCorrect ? 1 : 0);
          const earned = completeQuiz(lesson.id, finalScore, lesson.quiz.length);
          setKeysEarned(earned);
          setShowResult(true);
        }
      }, 1400);
    },
    [answered, currentIndex, currentQuestion.correctIndex, lesson.id, lesson.quiz.length, score, completeQuiz]
  );

  if (showResult) {
      const passed = score === lesson.quiz.length;

    return (
      <ResultView
        passed={passed}
        score={score}
        maxScore={lesson.quiz.length}
        keysEarned={keysEarned}
        onComplete={onComplete}
      />
    );
  }

  const { height } = useWindowDimensions();
  const minHeight = Math.max(480, height * 0.62);

  return (
    <Animated.View
      style={{
        flex: 1,
        backgroundColor: ThemeTokens.surfaces.card,
        borderRadius: 32,
        marginHorizontal: 16,
        paddingHorizontal: 22,
        paddingVertical: 26,
        borderWidth: 1,
        borderColor: "rgba(247, 244, 236, 0.1)",
        minHeight,
      }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
      <View>
        {/* Barre de progression */}
        <View
          style={{
            height: 5,
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            borderRadius: 3,
            marginBottom: 28,
            overflow: "hidden",
          }}
        >
          <View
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
            fontFamily: "InterSemiBold",
            fontSize: 11,
            letterSpacing: 1.2,
            color: "rgba(247, 244, 236, 0.5)",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Question {currentIndex + 1} / {lesson.quiz.length}
        </Text>

        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 26,
            color: ThemeTokens.text.onDark,
            lineHeight: 34,
            marginBottom: 28,
          }}
        >
          {currentQuestion.text}
        </Text>

        {currentQuestion.options.map((option, index) => (
          <OptionButton
            key={index}
            label={option}
            letter={letters[index]}
            selected={selectedIndex === index}
            disabled={answered}
            state={
              answered
                ? index === currentQuestion.correctIndex
                  ? "correct"
                  : selectedIndex === index
                  ? "wrong"
                  : "default"
                : "default"
            }
            onPress={() => handleSelect(index)}
          />
        ))}

        {answered && (
          <View
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              borderRadius: 18,
              padding: 18,
              marginTop: 8,
              borderWidth: 1,
              borderColor: "rgba(247, 244, 236, 0.08)",
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                color: ThemeTokens.colors.gold[300],
                marginBottom: 8,
              }}
            >
              Explication
            </Text>
            <Text
              style={{
                fontFamily: "InterRegular",
                fontSize: 13,
                color: "rgba(247, 244, 236, 0.75)",
                lineHeight: 20,
              }}
            >
              {currentQuestion.explanation}
            </Text>
          </View>
        )}
      </View>
      </ScrollView>
    </Animated.View>
  );
}
