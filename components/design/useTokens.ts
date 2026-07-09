import { useThemeStore } from "../../store/themeStore";
import { Tokens as LightTokens } from "./tokens";

export function useTokens() {
  const isDark = useThemeStore((s) => s.isDark);

  if (!isDark) {
    return {
      ...LightTokens,
      text: {
        ...LightTokens.text,
        primary: "#121211",
        secondary: "#3D3D38",
        muted: "#8A8A82",
        onDark: "#F7F4EC",
        onLight: "#121211",
        inverse: "#F7F4EC",
      },
    };
  }

  // ═══════════════════════════════════════════════════════════
  // DARK MODE — Palette "Minuit Jadis"
  //
  // Principe : fond très sombre neutre, cartes légèrement plus
  // claires, accents or et jade pour la couleur, texte crème.
  // Inspiré de Craft / Readwise / Bear en dark mode.
  //
  // BG       #0D0D12  ← quasi noir, légère teinte bleue/violette
  // Card     #1A1A24  ← +2 niveaux, à peine visible
  // Soft     #141420  ← intermédiaire
  // Accent   or #D9AE52, jade #3A7A61
  // ═══════════════════════════════════════════════════════════
  return {
    ...LightTokens,
    colors: {
      ...LightTokens.colors,
      glass: {
        ...LightTokens.colors.glass,
        background: "rgba(13, 13, 18, 0.85)",
        border: "rgba(217, 174, 82, 0.15)",   // Filet or subtil
        shimmer: "rgba(255, 255, 255, 0.05)",
      },
      neo: {
        // Identité de marque — inchangés
        primary: "#012d1d",       // Jade foncé (boutons, bordures actives)
        secondary: "#ac2471",     // Rose/magenta (accents secondaires)
        rose: "#9B2335",

        // Surfaces
        surface: "#0D0D12",           // Fond principal app : quasi noir
        surfaceCard: "#1A1A24",       // Cartes : légèrement plus clair
        surfaceContainerLow: "#141420", // Tab bar, encadrés légers
        surfaceContainer: "#1F1F2E",  // Séparateurs, containers secondaires

        // Variantes colorées — ton sur ton, très subtil
        greenPale: "#0F1C18",         // Vert très sombre (pas agressif)
        greenLight: "#1A3028",        // Vert un peu plus clair pour accents
        pinkPale: "#1C1018",          // Bordeaux sombre (pas criard)

        // Or tamisé pour les accents (gold cards)
        gold: "#2A2010",             // Fond or très sombre

        // Interface
        outline: "#6B7280",           // Gris neutre lisible
      },
    },
    surfaces: {
      ...LightTokens.surfaces,
      bg: LightTokens.surfaces.bgDark,
      card: LightTokens.surfaces.cardDark,
      cardSoft: LightTokens.surfaces.cardSoftDark,
      elevated: LightTokens.surfaces.elevatedDark,
      dark: "#060608",
    },
    text: {
      ...LightTokens.text,
      // Textes sur fond sombre
      primary: "#F0EBE0",           // Crème chaud — principal
      secondary: "#B8B4AE",         // Crème atténué — secondaire
      muted: "#6B7280",             // Gris moyen — infos secondaires

      // Textes dans les cartes sombres → aussi clairs
      onLight: "#F0EBE0",
      onDark: "#F0EBE0",
      inverse: "#0D0D12",

      // Accents colorés — plus lumineux pour le dark
      rose: "#F4A5B2",              // Rose clair sur sombre
      gold: "#D9AE52",              // Or standard — beau sur sombre
      jade: "#5BA88A",              // Jade moyen — lisible
    },
    border: {
      ...LightTokens.border,
      subtle: "rgba(240, 235, 224, 0.06)",
      light: "rgba(240, 235, 224, 0.12)",
      rose: "rgba(244, 165, 178, 0.25)",
      gold: "rgba(217, 174, 82, 0.30)",
    },
    shadows: {
      ...LightTokens.shadows,
      sm: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 3,
      },
      md: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 6,
      },
      // Ombres neo adaptées : légères lueurs colorées
      neoJade: {
        shadowColor: "#3A7A61",
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.6,
        shadowRadius: 0,
        elevation: 0,
      },
      neoJadeLg: {
        shadowColor: "#3A7A61",
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.6,
        shadowRadius: 0,
        elevation: 0,
      },
      neoRose: {
        shadowColor: "#ac2471",
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.6,
        shadowRadius: 0,
        elevation: 0,
      },
      neoRoseLg: {
        shadowColor: "#ac2471",
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.6,
        shadowRadius: 0,
        elevation: 0,
      },
      neoGold: {
        shadowColor: "#D9AE52",
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.5,
        shadowRadius: 0,
        elevation: 0,
      },
      neoGoldLg: {
        shadowColor: "#D9AE52",
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.5,
        shadowRadius: 0,
        elevation: 0,
      },
    },
  };
}

export { LightTokens };
