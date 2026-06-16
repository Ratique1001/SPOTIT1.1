import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProductCard } from "@/components/product/ProductCard";
import { Pill } from "@/components/ui/Pill";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { categories, discoverFeed, recentSearches, trendProducts } from "@/data/mockData";
import { palette, radius, spacing, type } from "@/theme/tokens";

export function SearchScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Buscar</Text>

        <PremiumCard style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>Buscar por producto, marca, estilo...</Text>
        </PremiumCard>

        <View style={styles.categoryRow}>
          {categories.map((category) => (
            <Pill key={category} label={category} />
          ))}
        </View>

        <SectionHeader title="Tendencias" rightText="Ver todo" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontal}>
          {trendProducts.map((product) => (
            <ProductCard
              key={product.id}
              title={product.name}
              subtitle={product.subtitle ?? product.brand}
              price={product.price}
              image={{ uri: product.image }}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Recientemente spoteado" rightText="Ver todo" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontal}>
          {discoverFeed.slice(0, 2).map((product) => (
            <ProductCard
              key={product.id}
              title={product.name}
              subtitle={product.brand}
              price={product.price}
              image={{ uri: product.image }}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Discover feed" rightText="Personalizado para ti" />
        <View style={styles.feedGrid}>
          {discoverFeed.map((item) => (
            <PremiumCard key={item.id} style={styles.feedCard}>
              <Image source={{ uri: item.image }} style={styles.feedImage} />
              <Text style={styles.feedTitle} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.feedBrand} numberOfLines={1}>
                {item.brand}
              </Text>
              <Text style={styles.feedPrice}>{item.price}</Text>
            </PremiumCard>
          ))}
        </View>

        <SectionHeader title="Búsquedas recientes" />
        <PremiumCard style={styles.recentCard}>
          {recentSearches.map((query, index) => (
            <View
              key={query}
              style={[
                styles.recentRow,
                index === recentSearches.length - 1 && styles.recentRowLast,
              ]}
            >
              <Text style={styles.recentText}>{query}</Text>
              <Text style={styles.recentMeta}>Abrir</Text>
            </View>
          ))}
        </PremiumCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.offWhite,
  },
  root: {
    flex: 1,
    backgroundColor: palette.offWhite,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.sm,
    paddingBottom: 120,
    gap: spacing.xl,
  },
  title: {
    ...type.display,
    color: palette.textPrimary,
  },
  searchBar: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  searchPlaceholder: {
    ...type.body,
    color: palette.textSecondary,
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  horizontal: {
    paddingRight: spacing.screen,
    gap: spacing.sm,
  },
  feedGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  feedCard: {
    width: "48%",
    flex: 1,
    minWidth: 150,
    padding: spacing.sm,
  },
  feedImage: {
    width: "100%",
    height: 116,
    borderRadius: radius.lg,
    marginBottom: spacing.xs,
    backgroundColor: palette.white,
  },
  feedTitle: {
    ...type.body,
    color: palette.textPrimary,
    fontWeight: "700",
  },
  feedBrand: {
    ...type.caption,
    color: palette.textSecondary,
    marginTop: 1,
  },
  feedPrice: {
    ...type.caption,
    color: palette.textPrimary,
    marginTop: 3,
    fontWeight: "700",
  },
  recentCard: {
    paddingHorizontal: spacing.md,
  },
  recentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
    paddingVertical: spacing.md,
  },
  recentRowLast: {
    borderBottomWidth: 0,
  },
  recentText: {
    ...type.body,
    color: palette.textPrimary,
  },
  recentMeta: {
    ...type.caption,
    color: palette.textSecondary,
    fontWeight: "700",
  },
});
