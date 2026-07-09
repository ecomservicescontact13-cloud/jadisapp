import React from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
} from "react-native-reanimated";
import MatchaAurora from "./MatchaAurora";
import PaperTexture from "./PaperTexture";
import MatchaLeaves from "./MatchaLeaves";
import MatchaParticles from "./MatchaParticles";
import AmbientParticles from "./AmbientParticles";
import MatchaWaves from "./MatchaWaves";
import { useTokens } from "./design/useTokens";
import { useCardsStore } from "../store/cardsStore";

interface FallingJadeBackgroundProps {
  scrollY?: SharedValue<number>;
}

const absoluteFill = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
};

export default function FallingJadeBackground({ scrollY }: FallingJadeBackgroundProps) {
  const Tokens = useTokens();
  const { height: H } = useWindowDimensions();
  const selectedTheme = useCardsStore((s) => s.selectedTheme);

  const parallaxBack = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: scrollY ? interpolate(scrollY.value, [0, H], [0, H * 0.06]) : 0,
      },
    ],
  }));

  const parallaxMid = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: scrollY ? interpolate(scrollY.value, [0, H], [0, -H * 0.03]) : 0,
      },
    ],
  }));

  const parallaxFront = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: scrollY ? interpolate(scrollY.value, [0, H], [0, -H * 0.1]) : 0,
      },
    ],
  }));

  const isDesert = selectedTheme === "hijra" || selectedTheme === "desert";
  const isPalace = selectedTheme === "yussuf" || selectedTheme === "palace";

  return (
    <View style={[absoluteFill, { backgroundColor: isDesert ? "#1F1105" : isPalace ? "#051A14" : Tokens.surfaces.bg }]}>
      <Animated.View style={[absoluteFill, parallaxBack]}>
        <MatchaAurora theme={selectedTheme} />
        <PaperTexture />
      </Animated.View>

      <Animated.View style={[absoluteFill, parallaxMid]}>
        {!isDesert && <MatchaLeaves count={14} />}
        {isDesert ? (
          <AmbientParticles count={30} colors={["#FFE0B2", "#FFB74D", "#FFEBB5"]} />
        ) : (
          <MatchaParticles count={24} />
        )}
      </Animated.View>

      <Animated.View style={[absoluteFill, parallaxFront]}>
        <AmbientParticles
          count={20}
          colors={
            isDesert
              ? ["#FFCC80", "#FFE082", "#ECEFF1"]
              : isPalace
              ? ["#D9AE52", "#82BBA3", "#E8D0A0"]
              : ["#A9C5B6", "#D99A9A", "#E8D0A0"]
          }
        />
      </Animated.View>

      {!isDesert && <MatchaWaves />}
    </View>
  );
}
