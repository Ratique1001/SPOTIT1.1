import type { PropsWithChildren } from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, spacing } from "@/lib/theme";

type ScreenProps = PropsWithChildren<{
  backgroundColor?: string;
  contentStyle?: ViewStyle;
}>;

export function Screen({
  backgroundColor = colors.white,
  children,
  contentStyle
}: ScreenProps) {
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
      <View style={[styles.content, contentStyle]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  content: {
    flex: 1,
    padding: spacing.lg
  }
});
