import React from "react";
import { View } from "react-native";
import {
  TodayIcon,
  RefletIcon,
  MiftahIcon,
  JardinIcon,
  CommunityIcon,
  ProfilIcon,
} from "./icons/NavigationIcons";
import {
  CheckIcon,
  PlusIcon,
  ArrowIcon,
  SendIcon,
  SettingsIcon,
  BellIcon,
  LockIcon,
  KeyIcon,
  EyeIcon,
} from "./icons/ActionIcons";
import { PeaceIcon, NeutralIcon, SadIcon, RestlessIcon, JoyfulIcon } from "./icons/MoodIcons";
import {
  LeafIcon,
  DropletIcon,
  FlowerIcon,
  SproutIcon,
  LocalFloristIcon,
  FlameIcon,
} from "./icons/NatureIcons";
import {
  ExploreIcon,
  PrayerIcon,
  HeartIcon,
  MoonIcon,
  SunIcon,
  BookIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CircleIcon,
  CalendarIcon,
  EarIcon,
  BowIcon,
  ScaleIcon,
  HandsIcon,
  ParentsIcon,
  StarIcon,
  SilenceIcon,
  HandIcon,
  CollectionsIcon,
  FallbackIcon,
} from "./icons/MiscIcons";

export interface JadeIconProps {
  variant:
    | "today"
    | "reflet"
    | "miftah"
    | "jardin"
    | "community"
    | "profil"
    | "check"
    | "plus"
    | "leaf"
    | "droplet"
    | "book"
    | "explore"
    | "prayer"
    | "heart"
    | "peace"
    | "neutral"
    | "sad"
    | "restless"
    | "joyful"
    | "settings"
    | "bell"
    | "arrow"
    | "moon"
    | "sun"
    | "send"
    | "bookOpen"
    | "checkCircle"
    | "lock"
    | "key"
    | "flower"
    | "sprout"
    | "localFlorist"
    | "collections"
    | "circle"
    | "calendar"
    | "eye"
    | "ear"
    | "bow"
    | "scale"
    | "hands"
    | "parents"
    | "star"
    | "silence"
    | "hand"
    | "flame";
  size?: number;
  color?: string;
  active?: boolean;
}

/**
 * JadeIcon — Système d'icônes pierre de jade
 * Zero emoji. Chaque icône est un symbole clair et reconnaissable
 * gravé dans une pierre de jade stylisée.
 */
function JadeIcon({ variant, size = 24, color, active = false }: JadeIconProps) {
  const s = size;
  const baseColor = color || (active ? "#1B4332" : "#2D6A4F");
  const accentColor = active ? "#9B2335" : color || "#9B2335";
  const goldColor = "#D4A574";
  const bg = active ? "#B7F0DB" : "#E8F5EE";

  const iconProps = { size: s, baseColor, accentColor, goldColor, active };

  const icons: Record<string, React.ReactNode> = {
    today: <TodayIcon {...iconProps} />,
    reflet: <RefletIcon {...iconProps} />,
    miftah: <MiftahIcon {...iconProps} />,
    jardin: <JardinIcon {...iconProps} />,
    community: <CommunityIcon {...iconProps} />,
    profil: <ProfilIcon {...iconProps} />,
    check: <CheckIcon {...iconProps} />,
    plus: <PlusIcon {...iconProps} />,
    leaf: <LeafIcon {...iconProps} />,
    droplet: <DropletIcon {...iconProps} />,
    book: <BookIcon {...iconProps} />,
    explore: <ExploreIcon {...iconProps} />,
    prayer: <PrayerIcon {...iconProps} />,
    heart: <HeartIcon {...iconProps} />,
    peace: <PeaceIcon {...iconProps} />,
    neutral: <NeutralIcon {...iconProps} />,
    sad: <SadIcon {...iconProps} />,
    restless: <RestlessIcon {...iconProps} />,
    joyful: <JoyfulIcon {...iconProps} />,
    settings: <SettingsIcon {...iconProps} />,
    bell: <BellIcon {...iconProps} />,
    arrow: <ArrowIcon {...iconProps} />,
    moon: <MoonIcon {...iconProps} />,
    sun: <SunIcon {...iconProps} />,
    send: <SendIcon {...iconProps} />,
    bookOpen: <BookOpenIcon {...iconProps} />,
    checkCircle: <CheckCircleIcon {...iconProps} />,
    lock: <LockIcon {...iconProps} />,
    key: <KeyIcon {...iconProps} />,
    flower: <FlowerIcon {...iconProps} />,
    sprout: <SproutIcon {...iconProps} />,
    localFlorist: <LocalFloristIcon {...iconProps} />,
    collections: <CollectionsIcon {...iconProps} />,
    circle: <CircleIcon {...iconProps} />,
    calendar: <CalendarIcon {...iconProps} />,
    eye: <EyeIcon {...iconProps} />,
    ear: <EarIcon {...iconProps} />,
    bow: <BowIcon {...iconProps} />,
    scale: <ScaleIcon {...iconProps} />,
    hands: <HandsIcon {...iconProps} />,
    parents: <ParentsIcon {...iconProps} />,
    star: <StarIcon {...iconProps} />,
    silence: <SilenceIcon {...iconProps} />,
    hand: <HandIcon {...iconProps} />,
    flame: <FlameIcon {...iconProps} />,
  };

  return (
    <View
      style={{
        width: s,
        height: s,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: s,
          height: s,
          borderRadius: s * 0.28,
          backgroundColor: bg,
        }}
      />
      <View style={{ position: "absolute" }}>{icons[variant] ?? <FallbackIcon {...iconProps} />}</View>
    </View>
  );
}

export default React.memo(JadeIcon);
