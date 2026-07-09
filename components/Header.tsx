import React from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "./design/useTokens";
import JadeIcon from "./JadeIcon";

export interface HeaderProps {
  title?: string;
  showLogo?: boolean;
  rightElement?: React.ReactNode;
  onNotificationPress?: () => void;
}

export default function Header({
  title,
  showLogo = true,
  rightElement,
  onNotificationPress,
}: HeaderProps) {
  const Tokens = useTokens();
  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: Tokens.colors.neo.surface }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderBottomWidth: 2,
          borderBottomColor: Tokens.colors.neo.primary,
          backgroundColor: Tokens.colors.neo.surface,
          shadowColor: Tokens.colors.neo.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 0,
          elevation: 0,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              borderWidth: 2,
              borderColor: Tokens.colors.neo.primary,
              overflow: "hidden",
              backgroundColor: Tokens.colors.neo.greenPale,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <JadeIcon variant="profil" size={24} color={Tokens.colors.neo.primary} />
          </View>
          {showLogo ? (
            <Text
              style={{
                fontFamily: "MerriweatherBold",
                fontSize: 28,
                color: Tokens.colors.neo.primary,
              }}
            >
              {title || "Jadis"}
            </Text>
          ) : null}
        </View>

        {rightElement || (
          <Pressable
            onPress={onNotificationPress}
            accessibilityLabel="Notifications"
            accessibilityRole="button"
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              borderWidth: 2,
              borderColor: Tokens.colors.neo.primary,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: Tokens.colors.neo.surfaceCard,
            }}
          >
            <JadeIcon variant="bell" size={22} color={Tokens.colors.neo.primary} />
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}
