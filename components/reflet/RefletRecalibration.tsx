import React, { useEffect } from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import RadarChart from "./RadarChart";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  DOMAIN_LABELS,
  type RefletDomain,
  type RefletProfile,
} from "../../store/refletStore";

interface RefletRecalibrationProps {
  previousProfile: RefletProfile;
  nextProfile: RefletProfile;
  onComplete?: () => void;
}

export default function RefletRecalibration({
  previousProfile,
  nextProfile,
  onComplete,
}: RefletRecalibrationProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();

  const ringScale = useSharedValue(0.8);
  const ringOpacity = useSharedValue(0);
  const pulse = useSharedValue(1);
  const progress = useSharedValue(0);

  useEffect(() => {
    ringScale.value = withTiming(1.2, { duration: 800, easing: Easing.out(Easing.quad) });
    ringOpacity.value = withTiming(0.25, { duration: 800, easing: Easing.out(Easing.quad) });
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 900, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    progress.value = withTiming(1, { duration: 2200, easing: Easing.bezier(0.25, 1, 0.5, 1) });

    const timer = setTimeout(() => {
      onComplete?.();
    }, 2400);

    return () => clearTimeout(timer);
  }, [onComplete, progress, pulse, ringOpacity, ringScale, reducedMotion]);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale.value }],
    opacity: ringOpacity.value,
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reducedMotion ? 1 : pulse.value }],
  }));

  const displayProfile: RefletProfile = {
    ...previousProfile,
    scores: Object.keys(previousProfile.scores).reduce((acc, domain) => {
      const d = domain as RefletDomain;
      const from = previousProfile.scores[d];
      const to = nextProfile.scores[d];
      acc[d] = Number((from + (to - from) * progress.value).toFixed(1));
      return acc;
    }, {} as Record<RefletDomain, number>),
  };

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(8, 28, 21, 0.85)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 100,
      }}
    >
      <Animated.View
        style={[
          {
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          },
          pulseStyle,
        ]}
      >
        <Animated.View
          style={[
            {
              position: "absolute",
              width: 320,
              height: 320,
              borderRadius: 160,
              borderWidth: 1,
              borderColor: ThemeTokens.colors.gold[400],
            },
            ringStyle,
          ]}
        />
        <Animated.View
          style={[
            {
              position: "absolute",
              width: 320,
              height: 320,
              borderRadius: 160,
              borderWidth: 1,
              borderColor: ThemeTokens.colors.jade[400],
            },
            useAnimatedStyle(() => ({
              transform: [{ scale: ringScale.value * 0.85 }],
              opacity: ringOpacity.value * 0.7,
            })),
          ]}
        />

        <RadarChart scores={displayProfile.scores} size={260} />

        <View style={{ alignItems: "center", marginTop: 24 }}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              letterSpacing: 1.5,
              color: ThemeTokens.colors.gold[400],
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Recalibration
          </Text>
          <Text
            style={{
              fontFamily: "MerriweatherSemiBold",
              fontSize: 22,
              color: ThemeTokens.colors.cream[50],
              textAlign: "center",
            }}
          >
            Tes nouvelles habitudes réajustent ton reflet…
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 28,
            gap: 10,
          }}
        >
          {Object.keys(displayProfile.scores).map((domain) => {
            const d = domain as RefletDomain;
            const from = previousProfile.scores[d];
            const to = nextProfile.scores[d];
            const diff = to - from;
            return (
              <View
                key={domain}
                style={{
                  backgroundColor: "rgba(8, 28, 21, 0.9)",
                  borderWidth: 1,
                  borderColor: "rgba(247, 244, 236, 0.1)",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 14,
                  minWidth: 92,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "InterMedium",
                    fontSize: 9,
                    color: "rgba(247, 244, 236, 0.65)",
                    textAlign: "center",
                    marginBottom: 2,
                  }}
                >
                  {DOMAIN_LABELS[d]}
                </Text>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 13,
                    color: ThemeTokens.colors.cream[50],
                  }}
                >
                  {displayProfile.scores[d].toFixed(1)}
                  {diff !== 0 && (
                    <Text
                      style={{
                        color: diff > 0 ? ThemeTokens.colors.jade[300] : ThemeTokens.colors.rose[500],
                        fontSize: 10,
                      }}
                    >
                      {" "}{diff > 0 ? "+" : ""}
                      {diff.toFixed(1)}
                    </Text>
                  )}
                </Text>
              </View>
            );
          })}
        </View>
      </Animated.View>
    </View>
  );
}
