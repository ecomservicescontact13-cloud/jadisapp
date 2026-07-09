import React from "react";
import { View, Text } from "react-native";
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
import Quiz from "../../../../components/miftah/Quiz";
import { getLessonById } from "../../../../store/miftahStore";

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();

  const headerOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const headerY = useSharedValue(reducedMotion ? 0 : -10);

  React.useEffect(() => {
    if (reducedMotion) return;
    headerOpacity.value = withDelay(50, withSpring(1, { stiffness: 300, damping: 28 }));
    headerY.value = withDelay(50, withSpring(0, { stiffness: 300, damping: 28 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerY.value }],
  }));

  const lesson = getLessonById(id);

  if (!lesson) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Quiz introuvable</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MiftahBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            paddingTop: 16,
            paddingBottom: 24,
          }}
        >
          {/* Header */}
          <Animated.View
            style={[
              {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 20,
                paddingHorizontal: 20,
              },
              headerStyle,
            ]}
          >
            <PressableScale onPress={() => router.back()} scale={0.92}>
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: "rgba(28, 28, 26, 0.08)",
                }}
              >
                <JadeIcon variant="arrow" size={22} />
              </View>
            </PressableScale>

            <View
              style={{
                backgroundColor: "rgba(176, 128, 42, 0.12)",
                paddingHorizontal: 14,
                paddingVertical: 6,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: "rgba(176, 128, 42, 0.25)",
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  color: ThemeTokens.colors.gold[700],
                  textTransform: "uppercase",
                }}
              >
                Quiz
              </Text>
            </View>
          </Animated.View>

          <Quiz
            lesson={lesson}
            onComplete={() => {
              router.push(`/(tabs)/miftah` as any);
            }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
