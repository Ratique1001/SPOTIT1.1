import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { palette, radius, spacing, type } from "@/theme/tokens";

type PillProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Pill({ label, selected, onPress }: PillProps) {
  return (
    <Pressable onPress={onPress} style={[styles.base, selected && styles.selected]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.white,
  },
  selected: {
    borderColor: palette.black,
    backgroundColor: palette.black,
  },
  label: {
    ...type.caption,
    fontWeight: "600",
    color: palette.textPrimary,
  },
  labelSelected: {
    color: palette.white,
  },
});
