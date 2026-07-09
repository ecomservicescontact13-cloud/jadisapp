import React from "react";
import { Stack } from "expo-router";

export default function MiftahLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="jardin" />
      <Stack.Screen name="boutique" />
      <Stack.Screen name="lesson/[id]" />
      <Stack.Screen name="quiz/[id]" />
    </Stack>
  );
}
