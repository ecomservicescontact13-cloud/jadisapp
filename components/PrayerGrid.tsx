import React, { useMemo } from "react";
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
import type { PrayerTimeData } from "../hooks/usePrayerTimes";
import { usePrayerStore } from "../store/prayerStore";
import JadeStone from "./JadeStone";

export interface PrayerGridProps {
  prayers: PrayerTimeData[];
}

const PRAYER_ARABIC_NAMES: Record<string, string> = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

export default function PrayerGrid({
  prayers,
}: PrayerGridProps) {
  const Tokens = useTokens();
  const { completed } = usePrayerStore();
  const completedCount = useMemo(
    () => prayers.filter((p) => completed.has(p.key)).length,
    [prayers, completed]
  );

  const rows: PrayerTimeData[][] = [];
  for (let i = 0; i < prayers.length; i += 2) {
    rows.push(prayers.slice(i, i + 2));
  }

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 26,
            color: Tokens.colors.neo.primary,
          }}
        >
          Tes Prières
        </Text>
        <View
          style={{
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: Tokens.colors.neo.surfaceContainer,
            borderWidth: 1,
            borderColor: Tokens.colors.neo.outline,
          }}
        >
          <Text
            style={{
              fontFamily: "InterMedium",
              fontSize: 10,
              letterSpacing: 0.4,
              color: Tokens.colors.neo.outline,
            }}
          >
            {completedCount}/5 ACCOMPLIES
          </Text>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={{ flexDirection: "row", gap: 12 }}>
            {row.map((prayer) => (
              <PrayerTile key={prayer.key} prayer={prayer} />
            ))}
            {row.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
      </View>
    </View>
  );
}

function PrayerTile({ prayer }: { prayer: PrayerTimeData }) {
  const Tokens = useTokens();
  const { completed, togglePrayer } = usePrayerStore();
  const reducedMotion = useReducedMotion();
  const active = completed.has(prayer.key);

  const progress = useSharedValue(active ? 1 : 0);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 220 });
  }, [active]);

  const bgStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [Tokens.colors.neo.surfaceCard, Tokens.colors.neo.primary]
    ),
  }));

  const arabicName = PRAYER_ARABIC_NAMES[prayer.name] || prayer.name;

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) scale.value = withSpring(0.96, { stiffness: 400, damping: 30 });
      }}
      onPressOut={() => {
        if (!reducedMotion) scale.value = withSpring(1, { stiffness: 400, damping: 30 });
      }}
      onPress={() => togglePrayer(prayer.key)}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          {
            alignItems: "center",
            paddingVertical: 16,
            borderRadius: 24,
            borderWidth: 2,
            borderColor: Tokens.colors.neo.primary,
            ...Tokens.shadows.neoRose,
          },
          bgStyle,
          { transform: [{ scale: scale.value }] },
        ]}
      >
        {/* Calligraphie arabe en haut */}
        <Text
          style={{
            fontFamily: "Amiri",
            fontSize: 30,
            lineHeight: 34,
            color: active ? Tokens.colors.neo.greenPale : "transparent",
            textShadowColor: active ? "rgba(0,0,0,0.2)" : "transparent",
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}
        >
          {active ? arabicName : " "}
        </Text>

        {/* Pierre de jade en haut à droite quand cochée */}
        {active && (
          <View style={{ position: "absolute", top: 10, right: 10 }}>
            <JadeStone size={22} state="glowing" />
          </View>
        )}

        {/* Cercle vide subtil quand non cochée */}
        {!active && (
          <View
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              width: 18,
              height: 18,
              borderRadius: 9,
              borderWidth: 2,
              borderColor: Tokens.colors.neo.primary,
              opacity: 0.25,
            }}
          />
        )}

        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 13,
            letterSpacing: 0.8,
            color: active ? "#FFFFFF" : Tokens.colors.neo.primary,
            marginTop: 4,
            textTransform: "uppercase",
          }}
        >
          {prayer.name.toUpperCase()}
        </Text>
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 12,
            color: active ? "rgba(255,255,255,0.75)" : Tokens.colors.neo.outline,
            marginTop: 4,
          }}
        >
          {prayer.formatted}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
