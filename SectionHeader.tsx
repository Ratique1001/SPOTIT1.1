import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { palette, type } from "@/theme/tokens";

type SectionHeaderProps = {
  title: string;
  rightText?: string;
};

export function SectionHeader({ title, rightText }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {rightText ? <Text style={styles.right}>{rightText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  title: {
    ...type.title,
    color: palette.textPrimary,
  },
  right: {
    ...type.caption,
    color: palette.textSecondary,
    fontWeight: "600",
  },
});
