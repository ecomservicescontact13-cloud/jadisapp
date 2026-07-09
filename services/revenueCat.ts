import { Platform } from "react-native";
import Purchases, { LOG_LEVEL } from "react-native-purchases";

// Clés API configurées depuis la console RevenueCat
const REVENUECAT_API_KEYS = {
  apple: process.env.EXPO_PUBLIC_REVENUECAT_APPLE_KEY || "", // Mettre à jour avec votre clé iOS réelle (appl_...) plus tard
  google: process.env.EXPO_PUBLIC_REVENUECAT_GOOGLE_KEY || "", // Mettre à jour avec votre clé Android réelle (goog_...) plus tard
};

export interface SubscriptionStatus {
  isActive: boolean;
  entitlements: string[];
  expirationDate: string | null;
}

/**
 * Détermine si le SDK RevenueCat est supporté sur la plateforme actuelle.
 */
const isSupportedPlatform = Platform.OS === "ios" || Platform.OS === "android";

/**
 * Initialise le SDK RevenueCat pour l'application.
 */
export async function initializeRevenueCat(userId?: string): Promise<void> {
  if (!isSupportedPlatform) {
    console.log("[RevenueCat] SDK non supporté sur cette plateforme (Web/Simulé). Utilisation du mock.");
    return;
  }

  console.log("[RevenueCat] Initialisation du SDK d'achats...");
  
  try {
    if (Platform.OS === "ios") {
      Purchases.configure({ apiKey: REVENUECAT_API_KEYS.apple, appUserID: userId });
    } else if (Platform.OS === "android") {
      Purchases.configure({ apiKey: REVENUECAT_API_KEYS.google, appUserID: userId });
    }

    // Activer les logs détaillés en développement
    if (__DEV__) {
      Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
    }
  } catch (error) {
    console.error("[RevenueCat] Erreur lors de l'initialisation du SDK :", error);
  }
}

/**
 * Identifie l'utilisateur connecté auprès de RevenueCat (lors du login).
 */
export async function identifyUserInRevenueCat(userId: string): Promise<void> {
  if (!isSupportedPlatform) {
    console.log(`[RevenueCat - Mock] Identification utilisateur : ${userId}`);
    return;
  }

  console.log(`[RevenueCat] Identification de l'utilisateur : ${userId}`);
  try {
    await Purchases.logIn(userId);
  } catch (e) {
    console.error("[RevenueCat] Erreur lors de l'identification de l'utilisateur :", e);
  }
}

/**
 * Récupère le statut des abonnements et les droits débloqués de l'utilisateur.
 */
export async function getCustomerInfo(): Promise<SubscriptionStatus> {
  if (!isSupportedPlatform) {
    // Retour simulé pour le Web ou plateformes non supportées
    return {
      isActive: false,
      entitlements: [],
      expirationDate: null,
    };
  }

  console.log("[RevenueCat] Récupération des informations d'achats...");
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const hasPro = customerInfo.entitlements.active["JADIS Pro"]?.isActive === true;
    return {
      isActive: hasPro,
      entitlements: Object.keys(customerInfo.entitlements.active),
      expirationDate: customerInfo.entitlements.active["JADIS Pro"]?.expirationDate || null,
    };
  } catch (e) {
    console.error("[RevenueCat] Impossible de charger les infos d'achats :", e);
    return { isActive: false, entitlements: [], expirationDate: null };
  }
}

/**
 * Déclenche l'achat d'un produit ou d'une carte Jadis.
 */
export async function purchaseFeature(packageIdentifier: string): Promise<boolean> {
  if (!isSupportedPlatform) {
    console.log(`[RevenueCat - Mock] Achat simulé du package : ${packageIdentifier}`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
  }

  console.log(`[RevenueCat] Lancement de l'achat pour le package : ${packageIdentifier}`);
  try {
    const offerings = await Purchases.getOfferings();
    
    // Essayer de trouver le package spécifié, ou le package mensuel par défaut
    const currentOffering = offerings.current;
    if (!currentOffering) {
      throw new Error("Aucune offre courante configurée dans le dashboard RevenueCat.");
    }
    
    const pkg = currentOffering.availablePackages.find(
      (p) => p.identifier === packageIdentifier || p.identifier === `$rc_${packageIdentifier}`
    ) || currentOffering.availablePackages[0]; // Fallback sur le premier package si non trouvé
    
    if (!pkg) {
      throw new Error(`Package ${packageIdentifier} non trouvé.`);
    }

    const { customerInfo } = await Purchases.purchasePackage(pkg);
    return customerInfo.entitlements.active["JADIS Pro"]?.isActive === true;
  } catch (e: any) {
    if (!e.userCancelled) {
      console.error("[RevenueCat] Erreur lors de la transaction :", e);
    }
    return false;
  }
}

/**
 * Restaure les achats de l'utilisateur (par exemple après réinstallation).
 */
export async function restorePurchases(): Promise<SubscriptionStatus> {
  if (!isSupportedPlatform) {
    console.log("[RevenueCat - Mock] Restauration simulée des achats.");
    return {
      isActive: false,
      entitlements: [],
      expirationDate: null,
    };
  }

  console.log("[RevenueCat] Restauration des achats...");
  try {
    const customerInfo = await Purchases.restorePurchases();
    const hasPro = customerInfo.entitlements.active["JADIS Pro"]?.isActive === true;
    return {
      isActive: hasPro,
      entitlements: Object.keys(customerInfo.entitlements.active),
      expirationDate: customerInfo.entitlements.active["JADIS Pro"]?.expirationDate || null,
    };
  } catch (e) {
    console.error("[RevenueCat] Erreur lors de la restauration des achats :", e);
    return { isActive: false, entitlements: [], expirationDate: null };
  }
}
