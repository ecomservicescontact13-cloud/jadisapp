import React, { useEffect } from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import MiftahBackground from "../../../../components/miftah/MiftahBackground";
import { useTokens } from "../../../../components/design/useTokens";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";
import PressableScale from "../../../../components/PressableScale";
import JadeIcon from "../../../../components/JadeIcon";
import NeoCard from "../../../../components/NeoCard";
import NeoButton from "../../../../components/NeoButton";
import LessonContent from "../../../../components/miftah/LessonContent";
import {
  getLessonById,
  useMiftahStore,
} from "../../../../store/miftahStore";
import { LessonBlock } from "../../../../store/miftahStore";

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const startLesson = useMiftahStore((s) => s.startLesson);

  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const scrollViewRef = React.useRef<ScrollView>(null);

  const headerOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const headerY = useSharedValue(reducedMotion ? 0 : 20);

  const lesson = getLessonById(id);

  useEffect(() => {
    if (lesson) {
      startLesson(lesson.id);
    }
  }, [lesson?.id]);

  useEffect(() => {
    if (reducedMotion) return;
    headerOpacity.value = withDelay(100, withSpring(1, { stiffness: 280, damping: 24 }));
    headerY.value = withDelay(100, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerY.value }],
  }));

  // Prepare slides for Revyse-style micro-learning
  const slides = React.useMemo(() => {
    if (!lesson) return [];
    const result: LessonBlock[][] = [];
    let currentSlide: LessonBlock[] = [];

    lesson.content.blocks.forEach((block) => {
      // In Revyse style, we show one main element per slide
      // But we attach section titles to the following block so they don't appear alone
      if (block.type === "section") {
        currentSlide.push(block);
      } else {
        currentSlide.push(block);
        result.push([...currentSlide]);
        currentSlide = [];
      }
    });

    // If there's a dangling section at the end (rare), push it
    if (currentSlide.length > 0) {
      result.push(currentSlide);
    }
    return result;
  }, [lesson]);

  if (!lesson || slides.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Leçon introuvable</Text>
      </View>
    );
  }

  const categoryLabel = lesson.category === "islamic" ? "Islamique" : "Psychologie";
  const progress = ((currentSlideIndex + 1) / slides.length) * 100;
  const activeSlideBlocks = slides[currentSlideIndex] || [];

  return (
    <View style={{ flex: 1, backgroundColor: ThemeTokens.colors.neo.surface }}>
      <MiftahBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        {/* Fixed Top Navigation and Progress Bar */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <Animated.View
            style={[
              {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 20,
                gap: 12,
              },
              headerStyle,
            ]}
          >
            {/* Exit Lesson Button */}
            <PressableScale onPress={() => router.back()} scale={0.92}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: ThemeTokens.colors.neo.surfaceCard,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1.5,
                  borderColor: ThemeTokens.colors.neo.primary,
                  shadowColor: ThemeTokens.colors.neo.primary,
                  shadowOffset: { width: 2, height: 2 },
                  shadowOpacity: 1,
                  shadowRadius: 0,
                  elevation: 2,
                }}
              >
                <JadeIcon variant="arrow" size={20} color={ThemeTokens.colors.neo.primary} />
              </View>
            </PressableScale>

            {/* Progress Bar Container */}
            <View
              style={{
                flex: 1,
                height: 14,
                borderRadius: 7,
                backgroundColor: ThemeTokens.colors.neo.surfaceCard,
                borderWidth: 1.5,
                borderColor: ThemeTokens.colors.neo.primary,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  backgroundColor: lesson.category === "islamic" ? ThemeTokens.colors.neo.gold : ThemeTokens.colors.neo.greenLight,
                }}
              />
            </View>

            {/* Counter */}
            <View
              style={{
                backgroundColor: ThemeTokens.colors.neo.surfaceCard,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 8,
                borderWidth: 1.5,
                borderColor: ThemeTokens.colors.neo.primary,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 12,
                  color: ThemeTokens.colors.neo.primary,
                }}
              >
                {currentSlideIndex + 1}/{slides.length}
              </Text>
            </View>
          </Animated.View>
        </View>

        {/* Scrollable Lesson Content */}
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: width < 360 ? 16 : 20,
            paddingTop: 8,
            paddingBottom: 160,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Card shown on the first slide only */}
          {currentSlideIndex === 0 && (
            <Animated.View style={headerStyle}>
              <NeoCard
                variant="outlined"
                shadow={lesson.category === "islamic" ? "gold" : "jade"}
                shadowSize="lg"
                style={{ marginBottom: 24 }}
                contentStyle={{ padding: 24 }}
              >
                <View
                  style={{
                    backgroundColor: lesson.category === "islamic" ? ThemeTokens.colors.neo.gold : ThemeTokens.colors.neo.greenPale,
                    alignSelf: "flex-start",
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: ThemeTokens.colors.neo.primary,
                    marginBottom: 16,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "InterBold",
                      fontSize: 11,
                      letterSpacing: 1,
                      color: ThemeTokens.colors.neo.primary,
                      textTransform: "uppercase",
                    }}
                  >
                    {categoryLabel}
                  </Text>
                </View>

                <Text
                  style={{
                    fontFamily: "InterBold",
                    fontSize: width < 360 ? 26 : 30,
                    color: ThemeTokens.colors.neo.primary,
                    lineHeight: width < 360 ? 32 : 36,
                    marginBottom: 10,
                  }}
                >
                  {lesson.title}
                </Text>

                <Text
                  style={{
                    fontFamily: "InterRegular",
                    fontSize: 15,
                    color: ThemeTokens.colors.ink[500],
                    lineHeight: 22,
                  }}
                >
                  {lesson.subtitle}
                </Text>
              </NeoCard>
            </Animated.View>
          )}

          {/* Active slide blocks */}
          <LessonContent blocks={activeSlideBlocks} />
        </ScrollView>

        {/* Floating bottom actions bar */}
        <View
          style={{
            position: "absolute",
            bottom: 24,
            left: 20,
            right: 20,
            flexDirection: "row",
            gap: 12,
          }}
        >
          {/* Back button within deck */}
          {currentSlideIndex > 0 && (
            <PressableScale
              onPress={() => {
                setCurrentSlideIndex(currentSlideIndex - 1);
                scrollViewRef.current?.scrollTo({ y: 0, animated: false });
              }}
              scale={0.97}
            >
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 18,
                  backgroundColor: ThemeTokens.colors.neo.surfaceCard,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 2,
                  borderColor: ThemeTokens.colors.neo.primary,
                  shadowColor: ThemeTokens.colors.neo.primary,
                  shadowOffset: { width: 3, height: 3 },
                  shadowOpacity: 1,
                  shadowRadius: 0,
                  elevation: 4,
                }}
              >
                <JadeIcon variant="arrow" size={24} color={ThemeTokens.colors.neo.primary} />
              </View>
            </PressableScale>
          )}

          {/* Continuer / Quiz button */}
          <View style={{ flex: 1 }}>
            {currentSlideIndex < slides.length - 1 ? (
              <NeoButton
                variant="green"
                shadow="jade"
                size="lg"
                onPress={() => {
                  setCurrentSlideIndex(currentSlideIndex + 1);
                  scrollViewRef.current?.scrollTo({ y: 0, animated: false });
                }}
                title="Continuer"
              />
            ) : (
              <NeoButton
                variant={lesson.category === "islamic" ? "gold" : "green"}
                shadow={lesson.category === "islamic" ? "gold" : "jade"}
                size="lg"
                onPress={() => router.push(`/(tabs)/miftah/quiz/${lesson.id}` as any)}
                title={`Faire le quiz · ${lesson.keyReward} clés`}
              />
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
