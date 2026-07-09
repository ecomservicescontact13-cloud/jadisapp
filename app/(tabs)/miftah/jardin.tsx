import React from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay } from "react-native-reanimated";
import { useTokens } from "../../../components/design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import PressableScale from "../../../components/PressableScale";
import NeoCard from "../../../components/NeoCard";
import JadeIcon from "../../../components/JadeIcon";
import GardenWorld from "../../../components/miftah/garden/GardenWorld";
import DesertView from "../../../components/miftah/garden/DesertView";
import OasisView from "../../../components/miftah/garden/OasisView";
import GardenView from "../../../components/miftah/garden/GardenView";
import {
  useGardenStore,
  WORLD_KEY_COSTS,
  type GardenWorldId,
} from "../../../store/gardenStore";
import { useMiftahStore } from "../../../store/miftahStore";
import { GARDEN_REWARDS } from "../../../components/miftah/garden/gardenRewards";
import HelpTooltip from "../../../components/design/HelpTooltip";
import { useTutorialStore } from "../../../store/tutorialStore";

const WORLD_ORDER: GardenWorldId[] = ["desert", "oasis", "garden"];

function Header({ keysBalance }: { keysBalance: number }) {
  const tokens = useTokens();
  const router = useRouter();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: tokens.spacing[5],
        paddingVertical: tokens.spacing[3],
        borderBottomWidth: 2,
        borderBottomColor: tokens.colors.neo.primary,
        backgroundColor: tokens.colors.neo.surface,
        shadowColor: tokens.colors.jade[600],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing[3] }}>
        <PressableScale onPress={() => router.back()} scale={0.92}>
          <NeoCard variant="outlined" shadow="jade" contentStyle={{ padding: tokens.spacing[2] }}>
            <JadeIcon variant="arrow" size={20} color={tokens.colors.neo.primary} />
          </NeoCard>
        </PressableScale>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 30,
            color: tokens.text.onLight,
          }}
        >
          Jardin
        </Text>
      </View>

      <PressableScale
        onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
        scale={0.96}
      >
        <NeoCard variant="gold" shadow="gold" contentStyle={{ paddingHorizontal: tokens.spacing[3], paddingVertical: tokens.spacing[2] }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing[2] }}>
            <JadeIcon variant="key" size={18} color={tokens.colors.gold[800]} />
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                color: tokens.text.onLight,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              {keysBalance} Clés
            </Text>
          </View>
        </NeoCard>
      </PressableScale>
    </View>
  );
}

function TitleSection() {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 20);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(80, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(80, withSpring(0, { stiffness: 280, damping: 24 }));
  }, [opacity, translateY, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ paddingHorizontal: tokens.spacing[5], marginBottom: tokens.spacing[6] }, style]}>
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: 12,
          color: tokens.text.jade,
          textTransform: "uppercase",
          letterSpacing: 1.5,
          marginBottom: tokens.spacing[1],
        }}
      >
        Votre jardin spirituel
      </Text>
      <Text
        style={{
          fontFamily: "InterRegular",
          fontSize: 14,
          color: tokens.text.muted,
          lineHeight: 22,
        }}
      >
        Traversez les trois mondes, cultivez la patience et faites éclore vos récompenses.
      </Text>
    </Animated.View>
  );
}

function OverviewScreen({
  onEnterWorld,
}: {
  onEnterWorld: (worldId: GardenWorldId) => void;
}) {
  const tokens = useTokens();
  const { width } = useWindowDimensions();
  const worlds = useGardenStore((s) => s.worlds);
  const selectedWorld = useGardenStore((s) => s.selectedWorld);
  const selectWorld = useGardenStore((s) => s.selectWorld);
  const unlockWorld = useGardenStore((s) => s.unlockWorld);
  const keysBalance = useMiftahStore((s) => s.keysBalance);
  const spendKeys = useMiftahStore((s) => s.spendKeys);
  const { hasSeenJardin, setHasSeenJardin, skipAllTutorials } = useTutorialStore();
  const router = useRouter();

  const handleUnlock = (worldId: GardenWorldId) => {
    const cost = WORLD_KEY_COSTS[worldId];
    if (keysBalance < cost) return;
    if (spendKeys(cost)) {
      unlockWorld(worldId);
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: tokens.surfaces.bg }}>
      <Header keysBalance={keysBalance} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: tokens.spacing[10] }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingTop: tokens.spacing[6] }}>
          <TitleSection />
          <View style={{ paddingHorizontal: width < 360 ? tokens.spacing[4] : tokens.spacing[5], gap: tokens.spacing[4] }}>
            {WORLD_ORDER.map((worldId, index) => {
              const world = worlds[worldId];
              return (
                <GardenWorld
                  key={worldId}
                  worldId={worldId}
                  progress={world.progress}
                  unlocked={world.unlocked}
                  selected={selectedWorld === worldId}
                  cost={WORLD_KEY_COSTS[worldId]}
                  keysBalance={keysBalance}
                  onSelect={() => selectWorld(worldId)}
                  onEnter={() => onEnterWorld(worldId)}
                  onUnlock={() => handleUnlock(worldId)}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>
      <HelpTooltip
        visible={!hasSeenJardin}
        title="Le Jardin Spirituel"
        description="Ici, tes efforts se transforment en fleurs et en oasis ! Utilise les clés et les graines gagnées grâce à tes leçons Miftah pour déverrouiller et faire grandir trois mondes : le Désert, l'Oasis et le Jardin."
        stepText="4/5"
        icon="jardin"
        colorTheme="jade"
        onNext={() => {
          setHasSeenJardin(true);
          router.push("/(tabs)/communaute" as any);
        }}
        onDismiss={skipAllTutorials}
      />
    </SafeAreaView>
  );
}

function WorldDetailScreen({
  worldId,
  onBack,
}: {
  worldId: GardenWorldId;
  onBack: () => void;
}) {
  const world = useGardenStore((s) => s.worlds[worldId]);
  const addProgress = useGardenStore((s) => s.addProgress);
  const unlockReward = useGardenStore((s) => s.unlockReward);

  const handleProgress = (amount: number) => {
    addProgress(worldId, amount);
    const nextProgress = Math.min(100, world.progress + amount);
    GARDEN_REWARDS[worldId].forEach((reward) => {
      if (nextProgress >= reward.progressThreshold && !world.rewards.includes(reward.id)) {
        unlockReward(worldId, reward.id);
      }
    });
  };

  switch (worldId) {
    case "desert":
      return (
        <DesertView
          progress={world.progress}
          unlockedRewards={world.rewards}
          onBack={onBack}
          onProgress={handleProgress}
        />
      );
    case "oasis":
      return (
        <OasisView
          progress={world.progress}
          unlockedRewards={world.rewards}
          onBack={onBack}
          onProgress={handleProgress}
        />
      );
    case "garden":
      return (
        <GardenView
          progress={world.progress}
          unlockedRewards={world.rewards}
          onBack={onBack}
          onProgress={handleProgress}
        />
      );
  }
}

export default function JardinScreen() {
  const selectedWorld = useGardenStore((s) => s.selectedWorld);
  const selectWorld = useGardenStore((s) => s.selectWorld);
  const [activeWorld, setActiveWorld] = React.useState<GardenWorldId | null>(null);

  React.useEffect(() => {
    return () => {
      selectWorld(null);
      setActiveWorld(null);
    };
  }, [selectWorld]);

  const handleEnterWorld = (worldId: GardenWorldId) => {
    selectWorld(worldId);
    setActiveWorld(worldId);
  };

  const handleBack = () => {
    selectWorld(null);
    setActiveWorld(null);
  };

  if (activeWorld) {
    return <WorldDetailScreen worldId={activeWorld} onBack={handleBack} />;
  }

  return <OverviewScreen onEnterWorld={handleEnterWorld} />;
}
