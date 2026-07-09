import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import {
  type Lesson,
  type LessonBlock,
} from "../../store/miftahStore";

interface LessonContentProps {
  blocks: LessonBlock[];
}

function BlockIcon({ type }: { type: LessonBlock["type"] }) {
  const color = "#2C5E4F";
  switch (type) {
    case "insight":
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path d="M12 2a7 7 0 0 1 7 7c0 4-3 6-5 8v2H10v-2c-2-2-5-4-5-8a7 7 0 0 1 7-7zM9 21h6" stroke={color} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );
    case "story":
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4v14a2 2 0 0 0 2 2h14" stroke={color} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );
    case "reflection":
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={2} />
          <Path d="M12 16v-4M12 8h.01" stroke={color} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );
    default:
      return null;
  }
}

function Block({ block }: { block: LessonBlock }) {
  const ThemeTokens = useTokens();

  switch (block.type) {
    case "section":
      return (
        <View style={{ marginTop: 8, marginBottom: 12 }}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              color: ThemeTokens.colors.jade[700],
              textTransform: "uppercase",
              letterSpacing: 1.2,
            }}
          >
            {block.title}
          </Text>
          <View
            style={{
              height: 2,
              width: 32,
              backgroundColor: ThemeTokens.colors.jade[300],
              marginTop: 8,
              borderRadius: 1,
            }}
          />
        </View>
      );

    case "lead":
      return (
        <Text
          style={{
            fontFamily: "InterBold",
            fontSize: 24,
            color: ThemeTokens.colors.ink[900],
            lineHeight: 32,
            marginBottom: 24,
          }}
        >
          {block.text}
        </Text>
      );

    case "paragraph":
      return (
        <Text
          style={{
            fontFamily: "InterRegular",
            fontSize: 19,
            color: ThemeTokens.colors.ink[600],
            lineHeight: 29,
            marginBottom: 22,
          }}
        >
          {block.text}
        </Text>
      );

    case "insight":
      return (
        <View
          style={{
            backgroundColor: "rgba(44, 94, 79, 0.08)",
            borderRadius: 20,
            padding: 20,
            marginBottom: 24,
            borderLeftWidth: 4,
            borderLeftColor: ThemeTokens.colors.jade[500],
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: "rgba(44, 94, 79, 0.12)",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}
            >
              <BlockIcon type="insight" />
            </View>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                letterSpacing: 1,
                color: ThemeTokens.colors.jade[700],
                textTransform: "uppercase",
              }}
            >
              Insight
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 19,
              color: ThemeTokens.colors.jade[900],
              lineHeight: 28,
            }}
          >
            {block.text}
          </Text>
        </View>
      );

    case "story":
      return (
        <View
          style={{
            backgroundColor: "rgba(176, 128, 42, 0.08)",
            borderRadius: 24,
            padding: 22,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: "rgba(176, 128, 42, 0.2)",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: "rgba(176, 128, 42, 0.12)",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}
            >
              <BlockIcon type="story" />
            </View>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                letterSpacing: 1,
                color: ThemeTokens.colors.gold[700],
                textTransform: "uppercase",
              }}
            >
              Petite histoire
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "InterMedium",
              fontSize: 18,
              color: ThemeTokens.colors.gold[900],
              lineHeight: 28,
              fontStyle: "italic",
            }}
          >
            {block.text}
          </Text>
        </View>
      );

    case "reflection":
      return (
        <View
          style={{
            backgroundColor: "rgba(155, 35, 53, 0.06)",
            borderRadius: 24,
            padding: 22,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: "rgba(155, 35, 53, 0.15)",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: "rgba(155, 35, 53, 0.1)",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}
            >
              <BlockIcon type="reflection" />
            </View>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                letterSpacing: 1,
                color: ThemeTokens.colors.rose[700],
                textTransform: "uppercase",
              }}
            >
              Réflexion
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "InterRegular",
              fontSize: 18,
              color: ThemeTokens.colors.rose[800],
              lineHeight: 28,
            }}
          >
            {block.text}
          </Text>
        </View>
      );

    case "takeaway":
      return (
        <View
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            borderRadius: 24,
            padding: 22,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: "rgba(28, 28, 26, 0.08)",
          }}
        >
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 11,
              letterSpacing: 1,
              color: ThemeTokens.colors.ink[400],
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Pour retenir
          </Text>
          {block.items.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 8,
                  backgroundColor: "rgba(44, 94, 79, 0.1)",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                  marginTop: 2,
                }}
              >
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 11,
                    color: ThemeTokens.colors.jade[700],
                  }}
                >
                  {index + 1}
                </Text>
              </View>
              <Text
                style={{
                  flex: 1,
                  fontFamily: "InterRegular",
                  fontSize: 17,
                  color: ThemeTokens.colors.ink[700],
                  lineHeight: 26,
                }}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>
      );

    default:
      return null;
  }
}

interface LessonContentProps {
  blocks: LessonBlock[];
}

export default function LessonContent({ blocks }: LessonContentProps) {
  return (
    <View style={{ flex: 1 }}>
      {blocks.map((block, index) => {
        const uniqueKey = 'text' in block && typeof block.text === 'string' ? block.text.substring(0, 20) : index.toString();
        return (
          <Animated.View 
            key={uniqueKey} 
            entering={FadeInDown.duration(500).springify()}
            style={{ marginBottom: 16 }}
          >
            <Block block={block} />
          </Animated.View>
        );
      })}
    </View>
  );
}
