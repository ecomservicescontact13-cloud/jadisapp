import React from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface KeyBalanceProps {
  balance: number;
}

export default function KeyBalance({ balance }: KeyBalanceProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(reducedMotion ? 1 : 0.9);

  React.useEffect(() => {
    if (reducedMotion) return;
    scale.value = withSpring(1, { stiffness: 300, damping: 28 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "flex-start",
          backgroundColor: ThemeTokens.surfaces.card,
          borderRadius: 20,
          paddingHorizontal: 16,
          paddingVertical: 10,
          borderWidth: 1,
          borderColor: "rgba(247, 244, 236, 0.12)",
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 6,
          backgroundColor: ThemeTokens.colors.gold[400],
          alignItems: "center",
          justifyContent: "center",
          marginRight: 10,
          transform: [{ rotate: "45deg" }],
        }}
      >
        <Text
          style={{
            fontSize: 10,
            color: ThemeTokens.surfaces.card,
            fontFamily: "InterSemiBold",
            transform: [{ rotate: "-45deg" }],
          }}
        >
          K
        </Text>
      </View>
      <View>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 10,
            letterSpacing: 1,
            color: "rgba(247, 244, 236, 0.6)",
            textTransform: "uppercase",
          }}
        >
          Clés
        </Text>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 20,
            color: ThemeTokens.colors.gold[300],
            lineHeight: 22,
          }}
        >
          {balance}
        </Text>
      </View>
    </Animated.View>
  );
}
