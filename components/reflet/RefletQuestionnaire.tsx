import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeInRight,
  FadeOutLeft,
} from "react-native-reanimated";

import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import JadeIcon from "../JadeIcon";
import {
  useRefletStore,
  REFLET_QUESTIONS,
} from "../../store/refletStore";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface RefletQuestionnaireProps {
  onComplete?: () => void;
}

export default function RefletQuestionnaire({
  onComplete,
}: RefletQuestionnaireProps) {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const { answers, answerQuestion, completeOnboarding } = useRefletStore();
  const [step, setStep] = useState(0);

  const progress = ((step + 1) / REFLET_QUESTIONS.length) * 100;
  const question = REFLET_QUESTIONS[step];
  const selected = answers.find((a) => a.questionId === question.id)?.optionIndex;

  const handleSelect = (index: number) => {
    answerQuestion(question.id, index);
    if (step < REFLET_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      completeOnboarding();
      onComplete?.();
    }
  };

  const goBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ marginBottom: 24 }}>
        <View
          style={{
            height: 6,
            borderRadius: 3,
            backgroundColor: ThemeTokens.surfaces.cardSoft,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              width: `${progress}%`,
              height: "100%",
              backgroundColor: ThemeTokens.colors.rose[700],
              borderRadius: 3,
            }}
          />
        </View>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 11,
            color: ThemeTokens.text.muted,
            marginTop: 8,
          }}
        >
          Question {step + 1} / {REFLET_QUESTIONS.length}
        </Text>
      </View>

      <Animated.View
        key={question.id}
        entering={FadeInRight.duration(300)}
        exiting={FadeOutLeft.duration(200)}
      >
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 26,
            color: ThemeTokens.text.onLight,
            lineHeight: 32,
            marginBottom: 24,
          }}
        >
          {question.text}
        </Text>

        <View style={{ gap: 12 }}>
        {question.options.map((option, index) => (
          <OptionRow
            key={`${question.id}-${index}`}
            index={index}
            label={option.label}
            selected={selected === index}
            onPress={() => handleSelect(index)}
          />
        ))}
        </View>
      </Animated.View>

      {step > 0 && (
        <Pressable
          onPress={goBack}
          style={({ pressed }) => ({
            alignSelf: "center",
            marginTop: 24,
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 20,
            backgroundColor: pressed
              ? ThemeTokens.colors.glass.borderDark
              : ThemeTokens.colors.glass.shimmerDark,
          })}
        >
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 13,
              color: ThemeTokens.text.secondary,
            }}
          >
            Précédent
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function OptionRow({
  index,
  label,
  selected,
  onPress,
}: {
  index: number;
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor: selected ? ThemeTokens.colors.rose[700] : ThemeTokens.surfaces.card,
    borderColor: selected ? ThemeTokens.border.light : ThemeTokens.border.light,
  }));

  return (
    <AnimatedPressable
      onPressIn={() => {
        if (!reducedMotion) scale.value = withSpring(0.97, { stiffness: 400, damping: 30 });
      }}
      onPressOut={() => {
        if (!reducedMotion) scale.value = withSpring(1, { stiffness: 400, damping: 30 });
      }}
      onPress={onPress}
      style={[
        {
          padding: 16,
          borderRadius: 20,
          borderWidth: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
        },
        animStyle,
      ]}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 12,
          backgroundColor: selected ? ThemeTokens.colors.glass.shimmer : ThemeTokens.colors.glass.borderDark,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 12,
            color: selected ? ThemeTokens.text.inverse : ThemeTokens.text.onDark,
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
          color: selected ? ThemeTokens.text.inverse : ThemeTokens.text.onDark,
          lineHeight: 20,
        }}
      >
        {label}
      </Text>
      {selected && <JadeIcon variant="checkCircle" size={18} color={ThemeTokens.text.inverse} />}
    </AnimatedPressable>
  );
}
