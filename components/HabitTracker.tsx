import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";

import { useTokens } from "./design/useTokens";
import { useReducedMotion } from "../hooks/useReducedMotion";
import JadeIcon from "./JadeIcon";
import JadeStone from "./JadeStone";
import HabitAddModal from "./HabitAddModal";
import { useHabitStore } from "../store/habitStore";

export default function HabitTracker() {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const { habits, toggleHabit, addHabit } = useHabitStore();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View>
      <View style={{ gap: 8 }}>
        {habits.map((habit) => {
          const isDone = habit.completedToday >= habit.targetPerDay;
          return (
            <HabitRow
              key={habit.id}
              habit={habit}
              isDone={isDone}
              onToggle={() => toggleHabit(habit.id)}
            />
          );
        })}
      </View>

      <Pressable
        onPress={() => setModalVisible(true)}
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          marginTop: 12,
          paddingHorizontal: 16,
          paddingVertical: 14,
          borderRadius: 20,
          backgroundColor: Tokens.colors.neo.primary,
          borderWidth: 2,
          borderColor: Tokens.colors.neo.primary,
          opacity: pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
          shadowColor: Tokens.colors.neo.secondary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: 3,
        })}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 8,
            backgroundColor: Tokens.colors.neo.greenPale,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <JadeIcon variant="plus" size={16} color={Tokens.colors.neo.primary} />
        </View>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 14,
            color: "#FFFFFF",
            flex: 1,
          }}
        >
          Ajouter une habitude
        </Text>
        <JadeStone size={22} state="glowing" />
      </Pressable>

      <HabitAddModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={addHabit}
      />
    </View>
  );
}

function HabitRow({
  habit,
  isDone,
  onToggle,
}: {
  habit: { id: string; name: string; icon: any; color: string };
  isDone: boolean;
  onToggle: () => void;
}) {
  const Tokens = useTokens();
  const ThemeTokens = Tokens;
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(isDone ? 1 : 0);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    progress.value = withTiming(isDone ? 1 : 0, { duration: 220 });
  }, [isDone]);

  const bgStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [ThemeTokens.surfaces.card, Tokens.colors.neo.primary]
    ),
  }));

  const textStyle = useAnimatedStyle(() => ({
    color: interpolateColor(
      progress.value,
      [0, 1],
      [ThemeTokens.text.onDark, Tokens.colors.white]
    ),
  }));

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) scale.value = withSpring(0.97, { stiffness: 400, damping: 30 });
      }}
      onPressOut={() => {
        if (!reducedMotion) scale.value = withSpring(1, { stiffness: 400, damping: 30 });
      }}
      onPress={() => {
        onToggle();
      }}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 16,
            borderRadius: 20,
            borderWidth: 1.5,
            borderColor: "rgba(255,255,255,0.15)",
          },
          bgStyle,
          { transform: [{ scale: scale.value }] },
        ]}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              backgroundColor: isDone ? Tokens.colors.neo.secondary : habit.color,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 2,
              borderColor: isDone ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.2)",
            }}
          >
            <JadeIcon
              variant={habit.icon}
              size={20}
              color={isDone ? Tokens.colors.white : Tokens.colors.white}
            />
          </View>
          <Animated.Text
            style={[
              {
                fontFamily: "InterMedium",
                fontSize: 14,
                textDecorationLine: isDone ? "line-through" : "none",
              },
              textStyle,
            ]}
          >
            {habit.name}
          </Animated.Text>
        </View>

        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 8,
            backgroundColor: isDone ? Tokens.colors.neo.greenPale : "rgba(255,255,255,0.15)",
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: isDone ? Tokens.colors.neo.primary : "rgba(255,255,255,0.2)",
          }}
        >
          {isDone && (
            <JadeStone size={18} state="glowing" />
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}
