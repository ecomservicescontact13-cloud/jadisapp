import { Tabs } from "expo-router";
import JadeTabBar from "../../components/JadeTabBar";
import { useRefletAutoSync } from "../../hooks/useRefletAutoSync";

export default function TabLayout() {
  useRefletAutoSync(); // Active la synchronisation en tâche de fond pour tous les onglets!

  return (
    <Tabs
      tabBar={() => <JadeTabBar />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="aujourdhui" options={{ title: "Aujourd'hui" }} />
      <Tabs.Screen name="reflet" options={{ title: "Le Reflet" }} />
      <Tabs.Screen name="miftah" options={{ title: "Miftah" }} />
      <Tabs.Screen name="communaute" options={{ title: "Communauté" }} />
      <Tabs.Screen name="profil" options={{ title: "Profil" }} />
    </Tabs>
  );
}
