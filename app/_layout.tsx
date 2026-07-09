import { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import RegularitySync from "../components/RegularitySync";
import { requestNotificationPermissions, schedulePeriodicReminders } from "../services/notifications";
import { initializeRevenueCat } from "../services/revenueCat";
import { useSubscriptionStore } from "../store/subscriptionStore";

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import {
  Merriweather_400Regular,
  Merriweather_700Bold,
} from "@expo-google-fonts/merriweather";
import { Amiri_400Regular, Amiri_700Bold } from "@expo-google-fonts/amiri";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter: Inter_400Regular,
    InterMedium: Inter_500Medium,
    InterSemiBold: Inter_600SemiBold,
    Merriweather: Merriweather_400Regular,
    MerriweatherMedium: Merriweather_400Regular,
    MerriweatherSemiBold: Merriweather_700Bold,
    MerriweatherBold: Merriweather_700Bold,
    Amiri: Amiri_400Regular,
    AmiriBold: Amiri_700Bold,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    async function initNotifications() {
      try {
        const granted = await requestNotificationPermissions();
        if (granted) {
          await schedulePeriodicReminders();
        }
      } catch (err) {
        console.warn("Erreur lors de l'initialisation des notifications :", err);
      }
    }
    initNotifications();
  }, []);

  useEffect(() => {
    async function initBilling() {
      await initializeRevenueCat();
      try {
        await useSubscriptionStore.getState().checkSubscriptionStatus();
      } catch (err) {
        console.warn("Erreur de synchronisation d'abonnement :", err);
      }
    }
    initBilling();
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <RegularitySync />
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </SafeAreaProvider>
  );
}
