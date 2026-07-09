import React from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { COLORS } from "../../constants/miftahMap";

export default React.memo(function FinalCard() {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 30);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(600, withSpring(1, { stiffness: 260, damping: 24 }));
    translateY.value = withDelay(600, withSpring(0, { stiffness: 260, damping: 24 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          alignSelf: "center",
          width: 280,
          backgroundColor: COLORS.finalCardBg,
          borderRadius: 28,
          padding: 24,
          borderWidth: 2,
          borderColor: COLORS.finalCardBorder,
          shadowColor: COLORS.finalCardShadow,
          shadowOffset: { width: 6, height: 6 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 6,
          alignItems: "center",
          overflow: "hidden",
        },
        style,
      ]}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 20,
          backgroundColor: COLORS.finalIconBg,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
          <Path d="M12 2C7 7 4 11 4 15a8 8 0 0 0 16 0c0-4-3-8-8-13z" fill={COLORS.finalIcon} fillOpacity={0.3} />
          <Path
            d="M12 22V10M12 10c-3 0-5-2-5-5 0-2 2-4 5-3 3-1 5 1 5 3 0 3-2 5-5 5z"
            stroke={COLORS.finalIcon}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      <Text
        style={{
          fontFamily: "MerriweatherSemiBold",
          fontSize: 26,
          color: COLORS.finalTitle,
          marginBottom: 6,
        }}
      >
        Le Jardin Final
      </Text>
      <Text
        style={{
          fontFamily: "InterRegular",
          fontSize: 13,
          color: COLORS.finalBody,
          textAlign: "center",
          lineHeight: 20,
        }}
      >
        Le but ultime de votre apprentissage vous attend ici.
      </Text>
    </Animated.View>
  );
});
