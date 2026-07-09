import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { COLORS, SIZES, type StepStatus } from "../../constants/miftahMap";

interface StepCircleProps {
  status: StepStatus;
  index: number;
}

function CheckIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12l5 5 9-9" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function LockIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 15v3M7 11V7a5 5 0 0 1 10 0v4M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function BookIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5V6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default React.memo(function StepCircle({ status, index }: StepCircleProps) {
  const reducedMotion = useReducedMotion();
  const pulse = useSharedValue(1);

  React.useEffect(() => {
    if (status !== "current" || reducedMotion) return;
    pulse.value = withRepeat(
      withTiming(1.08, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [status, reducedMotion]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const isPast = status === "past";
  const isCurrent = status === "current";
  const isLocked = status === "locked";
  const size = isCurrent ? SIZES.CIRCLE_CURRENT : SIZES.CIRCLE_PAST_LOCKED;

  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: isPast
            ? COLORS.circlePastBg
            : isCurrent
            ? COLORS.circleCurrentBg
            : COLORS.circleLockedBg,
          borderWidth: isCurrent ? 4 : 2,
          borderColor: isCurrent ? COLORS.circleCurrentBorder : isPast ? COLORS.circlePastBorder : COLORS.circleLockedBorder,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: isCurrent ? COLORS.circleCurrentShadow : COLORS.circleDefaultShadow,
          shadowOffset: { width: 4, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 4,
          transform: [{ rotate: isCurrent ? "0deg" : index % 2 === 0 ? "3deg" : "-6deg" }],
        },
        isCurrent ? pulseStyle : undefined,
      ]}
    >
      {isPast ? (
        <CheckIcon color={COLORS.checkIcon} />
      ) : isCurrent ? (
        <BookIcon color="#FFFFFF" />
      ) : (
        <LockIcon color={COLORS.lockIcon} />
      )}
    </Animated.View>
  );
});
