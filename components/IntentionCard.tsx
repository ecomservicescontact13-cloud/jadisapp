import React from "react";
import { View, Text, Pressable, ScrollView, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { useTokens } from "./design/useTokens";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useIntentionStore, DEFAULT_INTENTIONS, type Intention } from "../store/intentionStore";
import { useRefletStore, DOMAIN_LABELS, type RefletDomain } from "../store/refletStore";
import JadeIcon from "./JadeIcon";

const INTENTION_ICONS: Record<string, string> = {
  "baisser-regard": "eye",
  "parler-bien": "heart",
  patience: "peace",
  gratitude: "sun",
  ecoute: "ear",
  humilite: "bow",
  verite: "scale",
  pardon: "hands",
  concentration: "prayer",
  gentillesse: "flower",
  controle: "flame",
  remerciement: "parents",
  "intention-pure": "star",
  silence: "silence",
  aide: "hand",
  moderation: "droplet",
};

const FOCUS_CATEGORY_MAP: Record<RefletDomain, Intention["category"]> = {
  priere: "worship",
  dhikr: "worship",
  caractere: "character",
  relations: "relationships",
  sante: "self",
  intention: "self",
};

function pickSuggestedIntention(focus: RefletDomain | null): Intention | null {
  if (!focus) return null;
  const category = FOCUS_CATEGORY_MAP[focus];
  const candidates = DEFAULT_INTENTIONS.filter((i) => i.category === category);
  if (candidates.length === 0) return null;
  const dayIndex = new Date().getDate();
  return candidates[dayIndex % candidates.length];
}

export default function IntentionCard() {
  const Tokens = useTokens();
  const { width } = useWindowDimensions();
  const selectedIntention = useIntentionStore((s) => s.selectedIntention);
  const setIntention = useIntentionStore((s) => s.setIntention);
  const hasCompletedOnboarding = useRefletStore((s) => s.hasCompletedOnboarding);
  const focus = useRefletStore((s) => s.getTodayFocus());

  const featuredIntentions = DEFAULT_INTENTIONS.slice(0, 8);
  const suggested = !selectedIntention && hasCompletedOnboarding ? pickSuggestedIntention(focus) : null;

  return (
    <View style={{ gap: 14 }}>
      {suggested && focus && (
        <SuggestedBanner
          intention={suggested}
          focus={focus}
          onSelect={() => setIntention(suggested.id)}
        />
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 4, gap: 10 }}
      >
        {featuredIntentions.map((intention) => (
          <IntentionPill
            key={intention.id}
            intention={intention}
            active={selectedIntention === intention.id}
            onSelect={() => setIntention(intention.id)}
            compact={width < 360}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function SuggestedBanner({
  intention,
  focus,
  onSelect,
}: {
  intention: Intention;
  focus: RefletDomain;
  onSelect: () => void;
}) {
  const Tokens = useTokens();
  return (
    <Pressable onPress={onSelect}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          padding: 16,
          borderRadius: Tokens.radii.xl,
          backgroundColor: Tokens.colors.neo.gold,
          borderWidth: 2,
          borderColor: Tokens.colors.neo.primary,
          ...Tokens.shadows.neoJade,
        }}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 16,
            backgroundColor: Tokens.colors.neo.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <JadeIcon
            variant={(INTENTION_ICONS[intention.id] as any) || "star"}
            size={22}
            color="#FFFFFF"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 9,
              letterSpacing: 1,
              color: Tokens.colors.neo.primary,
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Aucune intention choisie
          </Text>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 14,
              color: Tokens.colors.neo.primary,
            }}
          >
            {intention.text}
          </Text>
          {intention.arabic ? (
            <Text
              style={{
                fontFamily: "MerriweatherMedium",
                fontSize: 14,
                color: Tokens.colors.neo.secondary,
                marginTop: 2,
              }}
            >
              {intention.arabic}
            </Text>
          ) : null}
        </View>
        <JadeIcon variant="arrow" size={20} color={Tokens.colors.neo.primary} />
      </View>
    </Pressable>
  );
}

function IntentionPill({
  intention,
  active,
  onSelect,
  compact,
}: {
  intention: { id: string; text: string; arabic?: string; category: string };
  active: boolean;
  onSelect: () => void;
  compact: boolean;
}) {
  const Tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(active ? 1 : 0);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 220 });
  }, [active]);

  const bgStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [Tokens.colors.neo.surfaceCard, "#9B2335"]
    ),
    borderColor: active ? "rgba(247,244,236,0.35)" : "rgba(1,45,29,0.15)",
  }));

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) scale.value = withSpring(0.96, { stiffness: 400, damping: 30 });
      }}
      onPressOut={() => {
        if (!reducedMotion) scale.value = withSpring(1, { stiffness: 400, damping: 30 });
      }}
      onPress={() => {
        onSelect();
      }}
    >
      <Animated.View
        style={[
          {
            width: compact ? 140 : 160,
            padding: 14,
            borderRadius: 20,
            borderWidth: 1.5,
            gap: 10,
            transform: [{ scale: scale.value }],
          },
          bgStyle,
        ]}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            backgroundColor: active ? "rgba(255,255,255,0.2)" : "rgba(155,35,53,0.1)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <JadeIcon
            variant={(INTENTION_ICONS[intention.id] as any) || "star"}
            size={20}
            color={active ? "#FFFFFF" : Tokens.colors.neo.primary}
            active={active}
          />
        </View>
        <View>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 13,
              color: active ? "#FFFFFF" : Tokens.colors.neo.primary,
              lineHeight: 18,
            }}
          >
            {intention.text}
          </Text>
          {intention.arabic ? (
            <Text
              style={{
                fontFamily: "MerriweatherMedium",
                fontSize: 14,
                color: active ? "rgba(255,255,255,0.75)" : Tokens.colors.neo.outline,
                marginTop: 2,
              }}
            >
              {intention.arabic}
            </Text>
          ) : null}
        </View>
      </Animated.View>
    </Pressable>
  );
}
