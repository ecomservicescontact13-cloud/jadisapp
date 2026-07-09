import { Redirect, type Href } from "expo-router";
import { useRefletStore } from "../store/refletStore";

export default function Index() {
  const hasCompletedOnboarding = useRefletStore((s) => s.hasCompletedOnboarding);
  return (
    <Redirect
      href={((hasCompletedOnboarding ? "/(tabs)/reflet" : "/onboarding") as Href)}
    />
  );
}
