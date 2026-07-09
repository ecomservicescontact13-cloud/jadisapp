import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useTokens } from "../design/useTokens";

export type CommunityTab = "groups" | "buddy" | "challenges";

interface CommunityTabsProps {
  activeTab: CommunityTab;
  onChange: (tab: CommunityTab) => void;
  counts?: {
    groups?: number;
    buddy?: number;
    challenges?: number;
  };
}

const TABS: { key: CommunityTab; label: string }[] = [
  { key: "groups", label: "Groupes" },
  { key: "buddy", label: "Buddy" },
  { key: "challenges", label: "Défis" },
];

export default function CommunityTabs({ activeTab, onChange, counts }: CommunityTabsProps) {
  const Tokens = useTokens();

  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: Tokens.colors.neo.surfaceContainerLow,
        borderRadius: Tokens.radii.full,
        borderWidth: 1.5,
        borderColor: Tokens.colors.neo.primary,
        padding: 4,
      }}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const count = counts?.[tab.key];
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: Tokens.spacing[1],
              paddingVertical: Tokens.spacing[3],
              borderRadius: Tokens.radii.full,
              backgroundColor: isActive ? Tokens.colors.neo.primary : "transparent",
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                letterSpacing: 0.4,
                color: isActive ? Tokens.colors.white : Tokens.colors.neo.primary,
              }}
            >
              {tab.label}
            </Text>
            {count !== undefined && count > 0 && (
              <View
                style={{
                  minWidth: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: isActive ? Tokens.colors.neo.gold : Tokens.colors.neo.primary,
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 4,
                }}
              >
                <Text
                  style={{
                    fontFamily: "InterBold",
                    fontSize: 10,
                    color: isActive ? Tokens.colors.neo.primary : Tokens.colors.white,
                  }}
                >
                  {count}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
