import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useTokens } from "./design/useTokens";
import { useReducedMotion } from "../hooks/useReducedMotion";
import JadeIcon from "./JadeIcon";
import type { Habit } from "../store/habitStore";

export type HabitCategory = Habit["category"];

export interface HabitAddModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (habit: Omit<Habit, "id" | "completedToday" | "streak" | "createdAt">) => void;
}

const CATEGORIES: { key: HabitCategory; label: string }[] = [
  { key: "spiritual", label: "Spirituel" },
  { key: "physical", label: "Corps" },
  { key: "mental", label: "Mental" },
  { key: "social", label: "Relation" },
  { key: "custom", label: "Personnel" },
];

const ICONS: { variant: Parameters<typeof JadeIcon>[0]["variant"]; label: string }[] = [
  { variant: "leaf", label: "Feuille" },
  { variant: "droplet", label: "Eau" },
  { variant: "book", label: "Livre" },
  { variant: "prayer", label: "Prière" },
  { variant: "heart", label: "Cœur" },
  { variant: "sun", label: "Soleil" },
  { variant: "moon", label: "Lune" },
  { variant: "star", label: "Étoile" },
  { variant: "flower", label: "Fleur" },
  { variant: "sprout", label: "Pousse" },
  { variant: "localFlorist", label: "Fleurs" },
  { variant: "flame", label: "Flamme" },
];

const COLORS = [
  "#88D8B0",
  "#ac2471",
  "#ffdf96",
  "#012d1d",
  "#3B82F6",
  "#B0802A",
  "#9B2335",
  "#4FAA8A",
];

const FREQUENCIES = ["Quotidien", "Par semaine", "Par mois", "À la demande"];
const TARGETS = [1, 2, 3, 5, 8];
const REMINDERS = ["Matin", "Midi", "Soir", "Personnalisé", "Aucun"];

export default function HabitAddModal({
  visible,
  onClose,
  onAdd,
}: HabitAddModalProps) {
  const Tokens = useTokens();
  const styles = useStyles();
  const reducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<HabitCategory>("spiritual");
  const [icon, setIcon] = useState<typeof ICONS[0]["variant"]>("leaf");
  const [color, setColor] = useState(COLORS[0]);
  const [frequency, setFrequency] = useState(FREQUENCIES[0]);
  const [target, setTarget] = useState(TARGETS[0]);
  const [reminder, setReminder] = useState(REMINDERS[0]);

  const opacity = useSharedValue(0);

  React.useEffect(() => {
    opacity.value = withTiming(visible ? 1 : 0, { duration: 220 });
  }, [visible]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      icon,
      color,
      category,
      targetPerDay: target,
    });
    reset();
    onClose();
  };

  const reset = () => {
    setName("");
    setCategory("spiritual");
    setIcon("leaf");
    setColor(COLORS[0]);
    setFrequency(FREQUENCIES[0]);
    setTarget(TARGETS[0]);
    setReminder(REMINDERS[0]);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reducedMotion ? "none" : "fade"}
      onRequestClose={handleClose}
    >
      <Animated.View style={[styles.overlay, overlayStyle]}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Nouvelle habitude</Text>
            <Pressable onPress={handleClose} accessibilityLabel="Fermer" accessibilityRole="button" style={styles.closeBtn}>
              <JadeIcon variant="plus" size={18} color={Tokens.colors.neo.primary} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.field}>
              <Text style={styles.label}>Nom de l'habitude</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Ex : Lire 10 pages de Coran"
                placeholderTextColor={Tokens.colors.neo.outline}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Catégorie</Text>
              <View style={styles.chipRow}>
                {CATEGORIES.map((cat) => (
                  <Pressable
                    key={cat.key}
                    onPress={() => setCategory(cat.key)}
                    style={[
                      styles.chip,
                      category === cat.key && styles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        category === cat.key && styles.chipTextActive,
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Icône</Text>
              <View style={styles.iconGrid}>
                {ICONS.map((item) => (
                  <Pressable
                    key={item.variant}
                    onPress={() => setIcon(item.variant)}
                    style={[
                      styles.iconOption,
                      icon === item.variant && styles.iconOptionActive,
                    ]}
                    accessibilityLabel={item.label}
                  >
                    <JadeIcon
                      variant={item.variant}
                      size={22}
                      color={Tokens.colors.neo.primary}
                    />
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Couleur</Text>
              <View style={styles.colorRow}>
                {COLORS.map((c) => (
                  <Pressable
                    key={c}
                    onPress={() => setColor(c)}
                    style={[
                      styles.colorOption,
                      { backgroundColor: c },
                      color === c && styles.colorOptionActive,
                    ]}
                  />
                ))}
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={styles.label}>Fréquence</Text>
                <View style={styles.chipRow}>
                  {FREQUENCIES.map((f) => (
                    <Pressable
                      key={f}
                      onPress={() => setFrequency(f)}
                      style={[
                        styles.chip,
                        frequency === f && styles.chipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          frequency === f && styles.chipTextActive,
                        ]}
                      >
                        {f}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Objectif quotidien</Text>
              <View style={styles.chipRow}>
                {TARGETS.map((t) => (
                  <Pressable
                    key={t}
                    onPress={() => setTarget(t)}
                    style={[
                      styles.chip,
                      target === t && styles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        target === t && styles.chipTextActive,
                      ]}
                    >
                      {t} / jour
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Rappel</Text>
              <View style={styles.chipRow}>
                {REMINDERS.map((r) => (
                  <Pressable
                    key={r}
                    onPress={() => setReminder(r)}
                    style={[
                      styles.chip,
                      reminder === r && styles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        reminder === r && styles.chipTextActive,
                      ]}
                    >
                      {r}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.actions}>
              <Pressable onPress={handleClose} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Annuler</Text>
              </Pressable>
              <Pressable
                onPress={handleSubmit}
                disabled={!name.trim()}
                style={[styles.submitBtn, !name.trim() && styles.submitDisabled]}
              >
                <Text style={styles.submitText}>Créer l'habitude</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    </Modal>
  );
}

function useStyles() {
  const Tokens = useTokens();
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(1, 45, 29, 0.45)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    modal: {
      backgroundColor: Tokens.colors.neo.surface,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      borderRadius: 28,
      width: "100%",
      maxHeight: "90%",
      padding: 22,
      shadowColor: Tokens.colors.neo.primary,
      shadowOffset: { width: 6, height: 6 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 10,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 18,
    },
    title: {
      fontFamily: "MerriweatherSemiBold",
      fontSize: 22,
      color: Tokens.colors.neo.primary,
    },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      backgroundColor: Tokens.colors.neo.surfaceCard,
      alignItems: "center",
      justifyContent: "center",
      transform: [{ rotate: "45deg" }],
    },
    field: {
      marginBottom: 16,
    },
    label: {
      fontFamily: "InterSemiBold",
      fontSize: 10,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: Tokens.colors.neo.primary,
      marginBottom: 6,
    },
    input: {
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      borderRadius: 16,
      backgroundColor: Tokens.colors.neo.surfaceCard,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontFamily: "InterMedium",
      fontSize: 14,
      color: Tokens.colors.neo.primary,
    },
    chipRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    chip: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 999,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      backgroundColor: Tokens.colors.neo.surfaceCard,
    },
    chipActive: {
      backgroundColor: Tokens.colors.neo.primary,
    },
    chipText: {
      fontFamily: "InterSemiBold",
      fontSize: 12,
      color: Tokens.colors.neo.primary,
    },
    chipTextActive: {
      color: "#FFFFFF",
    },
    iconGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    iconOption: {
      width: 44,
      height: 44,
      borderRadius: 14,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      backgroundColor: Tokens.colors.neo.surfaceCard,
      alignItems: "center",
      justifyContent: "center",
    },
    iconOptionActive: {
      backgroundColor: Tokens.colors.neo.greenPale,
      borderColor: Tokens.colors.neo.secondary,
    },
    colorRow: {
      flexDirection: "row",
      gap: 10,
      flexWrap: "wrap",
    },
    colorOption: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
    },
    colorOptionActive: {
      borderColor: Tokens.colors.neo.secondary,
      borderWidth: 3,
    },
    row: {
      flexDirection: "row",
      gap: 12,
    },
    actions: {
      flexDirection: "row",
      gap: 10,
      marginTop: 8,
      paddingBottom: 8,
    },
    cancelBtn: {
      flex: 1,
      paddingVertical: 13,
      borderRadius: 999,
      borderWidth: 1.5,
      borderColor: Tokens.colors.neo.outline,
      alignItems: "center",
    },
    cancelText: {
      fontFamily: "InterSemiBold",
      fontSize: 13,
      color: Tokens.colors.neo.primary,
    },
    submitBtn: {
      flex: 2,
      paddingVertical: 13,
      borderRadius: 999,
      backgroundColor: Tokens.colors.neo.primary,
      borderWidth: 2,
      borderColor: Tokens.colors.neo.primary,
      alignItems: "center",
      shadowColor: Tokens.colors.neo.secondary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 3,
    },
    submitDisabled: {
      opacity: 0.5,
    },
    submitText: {
      fontFamily: "InterSemiBold",
      fontSize: 13,
      color: "#FFFFFF",
      textTransform: "uppercase",
      letterSpacing: 0.4,
    },
  });
}
