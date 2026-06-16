import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { palette } from "@/theme/tokens";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: palette.black },
          animation: "fade",
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="result"
          options={{
            animation: "slide_from_right",
            contentStyle: { backgroundColor: palette.offWhite },
          }}
        />
      </Stack>
    </>
  );
}
