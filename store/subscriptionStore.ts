import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import {
  purchaseFeature,
  restorePurchases as restorePurchasesService,
  getCustomerInfo,
} from "../services/revenueCat";

export interface SubscriptionState {
  isPremium: boolean;
  price: string;
  purchasePremium: () => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;
  setPremium: (premium: boolean) => void;
  checkSubscriptionStatus: () => Promise<boolean>;
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      isPremium: false,
      price: "5,99 € / mois",
      purchasePremium: async () => {
        try {
          // Utilise le package "monthly" (lié à JADIS Pro)
          const success = await purchaseFeature("monthly");
          if (success) {
            set({ isPremium: true });
          }
          return success;
        } catch (error) {
          console.error("[SubscriptionStore] Erreur d'achat :", error);
          return false;
        }
      },
      restorePurchases: async () => {
        try {
          const status = await restorePurchasesService();
          set({ isPremium: status.isActive });
          return status.isActive;
        } catch (error) {
          console.error("[SubscriptionStore] Erreur de restauration :", error);
          return false;
        }
      },
      setPremium: (premium) => set({ isPremium: premium }),
      checkSubscriptionStatus: async () => {
        try {
          const status = await getCustomerInfo();
          set({ isPremium: status.isActive });
          return status.isActive;
        } catch (error) {
          console.error("[SubscriptionStore] Erreur de vérification du statut :", error);
          return false;
        }
      },
    }),
    {
      name: "jadis-subscription-v1",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
