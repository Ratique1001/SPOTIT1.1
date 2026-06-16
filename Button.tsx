import type { PropsWithChildren } from "react";
import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type ViewStyle
} from "react-native";

import { colors, radius, spacing } from "@/lib/theme";
import { AppText } from "./AppText";

type ButtonProps = PropsWithChildren<
  Omit<PressableProps, "style"> & {
    style?: ViewStyle;
  }
>;

export function Button({ children, style, ...pressableProps }: ButtonProps) {
  return (
    <Pressable
      {...pressableProps}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        pressableProps.disabled && styles.disabled,
        style
      ]}
    >
      <AppText variant="body" color={colors.white} style={styles.label}>
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    paddingHorizontal: spacing.lg
  },
  pressed: {
    opacity: 0.8
  },
  disabled: {
    opacity: 0.4
  },
  label: {
    fontWeight: "800"
  }
});
