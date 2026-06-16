import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";

import { PremiumCard } from "@/components/ui/PremiumCard";
import { palette, radius, spacing, type } from "@/theme/tokens";

type ProductCardProps = {
  title: string;
  subtitle: string;
  price: string;
  image: ImageSourcePropType;
  compact?: boolean;
};

export function ProductCard({
  title,
  subtitle,
  price,
  image,
  compact,
}: ProductCardProps) {
  return (
    <PremiumCard style={[styles.card, compact && styles.compact]}>
      <Image source={image} style={[styles.image, compact && styles.imageCompact]} />
      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
        <Text style={styles.price}>{price}</Text>
      </View>
    </PremiumCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 208,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  compact: {
    width: "48%",
    flex: 1,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: radius.lg,
    backgroundColor: palette.offWhite,
  },
  imageCompact: {
    height: 120,
  },
  textBlock: {
    gap: 3,
  },
  title: {
    ...type.subtitle,
    color: palette.textPrimary,
  },
  subtitle: {
    ...type.caption,
    color: palette.textSecondary,
  },
  price: {
    ...type.body,
    marginTop: 2,
    color: palette.textPrimary,
    fontWeight: "700",
  },
});
