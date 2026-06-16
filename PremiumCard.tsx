import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { palette, radius, shadow } from "@/theme/tokens";

type PremiumCardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function PremiumCard({ children, style }: PremiumCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.white,
    ...shadow.card,
  },
});
