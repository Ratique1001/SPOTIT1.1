import type { PropsWithChildren } from "react";
import { StyleSheet, Text, type TextStyle } from "react-native";

import { colors, typography } from "@/lib/theme";

type AppTextProps = PropsWithChildren<{
  variant?: keyof typeof typography;
  color?: string;
  style?: TextStyle;
}>;

export function AppText({
  variant = "body",
  color = colors.black,
  children,
  style
}: AppTextProps) {
  return (
    <Text style={[styles.base, typography[variant], { color }, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false
  }
});
