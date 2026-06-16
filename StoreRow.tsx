import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { palette, spacing, type } from "@/theme/tokens";

type StoreRowProps = {
  name: string;
  price: string;
  availability: string;
  distance: string;
  isLast?: boolean;
};

export function StoreRow({
  name,
  price,
  availability,
  distance,
  isLast,
}: StoreRowProps) {
  return (
    <View style={[styles.row, isLast && styles.lastRow]}>
      <View style={styles.left}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.availability}>{availability}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.distance}>{distance}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  left: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...type.subtitle,
    color: palette.textPrimary,
  },
  availability: {
    ...type.caption,
    color: palette.textSecondary,
  },
  right: {
    alignItems: "flex-end",
    gap: 2,
  },
  price: {
    ...type.body,
    color: palette.textPrimary,
    fontWeight: "700",
  },
  distance: {
    ...type.caption,
    color: palette.success,
    fontWeight: "700",
  },
});
