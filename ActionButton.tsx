import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { palette, radius, spacing, type } from "@/theme/tokens";

type ActionButtonProps = {
  label: string;
  variant?: "primary" | "secondary";
  onPress?: () => void;
};

export function ActionButton({
  label,
  variant = "secondary",
  onPress,
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, variant === "primary" ? styles.primary : styles.secondary]}
    >
      <Text style={[styles.label, variant === "primary" && styles.labelPrimary]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm + 1,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: palette.black,
    borderWidth: 1,
    borderColor: palette.black,
  },
  secondary: {
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.line,
  },
  label: {
    ...type.body,
    color: palette.textPrimary,
    fontWeight: "600",
  },
  labelPrimary: {
    color: palette.white,
  },
});
