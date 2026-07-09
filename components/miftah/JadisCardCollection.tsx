import React from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import IllustratedCard from "./IllustratedCard";
import { JADIS_CARDS, useCardsStore, type JadisCard } from "../../store/cardsStore";
import { useMiftahStore } from "../../store/miftahStore";
import CardUnlockModal from "./CardUnlockModal";

interface JadisCardCollectionProps {
  showHeader?: boolean;
}

export default function JadisCardCollection({ showHeader = true }: JadisCardCollectionProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();
  const keysBalance = useMiftahStore((s) => s.keysBalance);
  const spendKeys = useMiftahStore((s) => s.spendKeys);
  const { ownedCards, unlockCard } = useCardsStore();
  const [selectedCard, setSelectedCard] = React.useState<JadisCard | null>(null);

  const headerOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const headerY = useSharedValue(reducedMotion ? 0 : 16);

  React.useEffect(() => {
    if (reducedMotion) return;
    headerOpacity.value = withDelay(100, withSpring(1, { stiffness: 280, damping: 24 }));
    headerY.value = withDelay(100, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerY.value }],
  }));

  const handleUnlock = (cardId: string) => {
    const card = JADIS_CARDS.find((c) => c.id === cardId);
    if (!card) return;
    setSelectedCard(card);
  };

  const confirmUnlock = () => {
    if (!selectedCard) return;
    unlockCard(selectedCard.id, keysBalance, (amount) => spendKeys(amount));
    setSelectedCard(null);
  };

  const cardWidth = Math.min(width - 64, 320);

  return (
    <View style={{ marginBottom: 32 }}>
      {showHeader && (
        <Animated.View style={[{ paddingHorizontal: 4, marginBottom: 20 }, headerStyle]}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              letterSpacing: 1.5,
              color: ThemeTokens.colors.gold[600],
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Cartes Jadis
          </Text>
          <Text
            style={{
              fontFamily: "InterRegular",
              fontSize: 14,
              color: ThemeTokens.colors.ink[500],
              lineHeight: 20,
            }}
          >
            Collectionne les figures et événements qui façonnent la foi.
          </Text>
        </Animated.View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={cardWidth + 24}
        snapToAlignment="start"
        contentContainerStyle={{ paddingHorizontal: 20, gap: 24 }}
      >
        {JADIS_CARDS.map((card, index) => (
          <View key={card.id} style={{ width: cardWidth }}>
            <IllustratedCard
              card={card}
              owned={ownedCards.includes(card.id)}
              keysBalance={keysBalance}
              onUnlock={() => handleUnlock(card.id)}
              index={index}
            />
          </View>
        ))}
      </ScrollView>

      <CardUnlockModal
        card={selectedCard}
        visible={selectedCard !== null}
        keysBalance={keysBalance}
        onConfirm={confirmUnlock}
        onCancel={() => setSelectedCard(null)}
      />
    </View>
  );
}
