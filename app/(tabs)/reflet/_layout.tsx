import { Stack } from "expo-router";

export default function RefletLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="semaine" />
    </Stack>
  );
}
