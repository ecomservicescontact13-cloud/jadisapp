import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useRouter, usePathname } from "expo-router";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import PressableScale from "./PressableScale";
import { useTokens } from "./design/useTokens";
import JadeIcon from "./JadeIcon";

const TABS = [
  { name: "aujourdhui", label: "Aujourd'hui", icon: "calendar" as const, href: "/(tabs)/aujourdhui" },
  { name: "reflet", label: "Reflet", icon: "reflet" as const, href: "/(tabs)/reflet" },
  { name: "miftah", label: "Miftah", icon: "bookOpen" as const, href: "/(tabs)/miftah" },
  { name: "communaute", label: "Communauté", icon: "community" as const, href: "/(tabs)/communaute" },
  { name: "profil", label: "Profil", icon: "profil" as const, href: "/(tabs)/profil" },
];

const navigateToTab = (router: ReturnType<typeof useRouter>, href: string) => {
  router.push(href as any);
};

export default function JadeTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const Tokens = useTokens();

  const tabWidth = width / TABS.length;
  const pillWidth = Math.min(tabWidth * 0.72, 60);
  const barHorizontal = Math.max(10, width * 0.03);
  const iconSize = width < 380 ? 18 : 20;
  const fontSize = width < 380 ? 8 : 9;

  const activeIndex = React.useMemo(() => {
    const matches = TABS.map((t, i) => ({
      i,
      href: t.href,
      isMatch: pathname === t.href || pathname.startsWith(`${t.href}/`),
    })).filter((m) => m.isMatch);

    if (matches.length === 0) return -1;
    // Sélectionne le href le plus spécifique (le plus long) pour éviter les ambiguïtés
    return matches.reduce((best, current) =>
      current.href.length > best.href.length ? current : best
    ).i;
  }, [pathname]);
  const indicatorX = useSharedValue(0);

  React.useEffect(() => {
    indicatorX.value = withSpring(
      activeIndex * tabWidth + (tabWidth - pillWidth) / 2,
      { stiffness: 400, damping: 30 }
    );
  }, [activeIndex, tabWidth, pillWidth]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const isLessonOrQuiz = pathname.includes("/lesson/") || pathname.includes("/quiz/");
  if (isLessonOrQuiz) {
    return null;
  }

  return (
    <View
      style={{
        position: "absolute",
        bottom: 20,
        left: barHorizontal,
        right: barHorizontal,
        height: 72,
        borderRadius: 26,
        overflow: "hidden",
        backgroundColor: Tokens.colors.neo.surfaceContainerLow,
        borderWidth: 2,
        borderColor: Tokens.colors.neo.primary,
        shadowColor: Tokens.colors.neo.primary,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 0,
      }}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            top: 8,
            bottom: 8,
            width: pillWidth,
            borderRadius: 18,
            backgroundColor: Tokens.colors.neo.primary,
            ...Tokens.shadows.neoRose,
          },
          indicatorStyle,
        ]}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          height: "100%",
        }}
      >
        {TABS.map((tab, index) => {
          const isActive = activeIndex === index;
          return (
            <PressableScale
              key={tab.name}
              onPress={() => navigateToTab(router, tab.href)}
              scale={0.92}
              style={{
                alignItems: "center",
                justifyContent: "center",
                width: tabWidth - 8,
                zIndex: 1,
                gap: 3,
              }}
            >
              <JadeIcon
                variant={tab.icon}
                size={iconSize}
                color={isActive ? "#FFFFFF" : Tokens.colors.neo.outline}
                active={isActive}
              />
              <Text
                style={{
                  fontFamily: isActive ? "InterSemiBold" : "InterMedium",
                  fontSize: fontSize,
                  letterSpacing: 0.2,
                  color: isActive ? "#FFFFFF" : Tokens.colors.neo.outline,
                }}
              >
                {tab.label}
              </Text>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}
