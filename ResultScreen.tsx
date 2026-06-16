import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { ProductCard } from "@/components/product/ProductCard";
import { StoreRow } from "@/components/product/StoreRow";
import { ActionButton } from "@/components/ui/ActionButton";
import { Pill } from "@/components/ui/Pill";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { detectedProduct, similarProducts, storeComparisons } from "@/data/mockData";
import { palette, spacing, type } from "@/theme/tokens";

const filterPills = ["Mejor match", "Más barato", "Premium", "Más cercano"];

export function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ imageUri?: string }>();
  const [selectedFilter, setSelectedFilter] = useState(filterPills[0]);
  const [saved, setSaved] = useState(false);

  const fade = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, translateY]);

  const heroImage = useMemo(
    () => (params.imageUri ? { uri: params.imageUri } : { uri: detectedProduct.image }),
    [params.imageUri],
  );

  const handleShare = async () => {
    await Share.share({
      message: `${detectedProduct.name} · ${detectedProduct.priceRange}`,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <Animated.View style={{ flex: 1, opacity: fade, transform: [{ translateY }] }}>
        <ScrollView
          style={styles.root}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Pressable style={styles.backRow} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={18} color={palette.textPrimary} />
            <Text style={styles.backText}>Camera</Text>
          </Pressable>

          <PremiumCard style={styles.heroCard}>
            <Text style={styles.matchBadge}>MEJOR MATCH</Text>
            <View style={styles.heroBody}>
              <Image source={heroImage} style={styles.heroImage} />
              <View style={styles.heroMeta}>
                <Text style={styles.productName}>{detectedProduct.name}</Text>
                <Text style={styles.productDetail}>Brand: {detectedProduct.brand}</Text>
                <Text style={styles.productDetail}>Color: {detectedProduct.color}</Text>
                <Text style={styles.productDetail}>Style: {detectedProduct.style}</Text>
                <Text style={styles.score}>{detectedProduct.matchScore}</Text>
                <Text style={styles.similarity}>
                  Similaridad: {detectedProduct.similarity}
                </Text>
                <Text style={styles.status}>{detectedProduct.status}</Text>
              </View>
            </View>
            <Text style={styles.priceRange}>{detectedProduct.priceRange}</Text>
          </PremiumCard>

          <View style={styles.actions}>
            <ActionButton
              label={saved ? "Guardado" : "Guardar"}
              variant={saved ? "primary" : "secondary"}
              onPress={() => setSaved((prev) => !prev)}
            />
            <ActionButton label="Compartir" onPress={handleShare} />
          </View>

          <SectionHeader title="¿Dónde comprarlo?" />
          <View style={styles.pills}>
            {filterPills.map((pill) => (
              <Pill
                key={pill}
                label={pill}
                selected={selectedFilter === pill}
                onPress={() => setSelectedFilter(pill)}
              />
            ))}
          </View>

          <PremiumCard style={styles.storeCard}>
            {storeComparisons.map((store, index) => (
              <StoreRow
                key={store.id}
                name={store.name}
                price={store.price}
                availability={store.availability}
                distance={store.distance}
                isLast={index === storeComparisons.length - 1}
              />
            ))}
          </PremiumCard>

          <PremiumCard style={styles.closestCard}>
            <Text style={styles.closestLabel}>Closest store</Text>
            <View style={styles.closestHeader}>
              <View>
                <Text style={styles.closestName}>ZARA Buenavista</Text>
                <Text style={styles.closestCity}>Barranquilla, Atlántico</Text>
              </View>
              <Text style={styles.closestDistance}>2.1 km</Text>
            </View>
            <Text style={styles.closestHours}>Abierto · 10:00 - 9:00 PM</Text>
          </PremiumCard>

          <SectionHeader title="Productos similares" rightText="Ver todo" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontal}
          >
            {similarProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.name}
                subtitle={product.brand}
                price={product.price}
                image={{ uri: product.image }}
              />
            ))}
          </ScrollView>
        </ScrollView>
      </Animated.View>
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
    paddingBottom: 36,
    gap: spacing.xl,
  },
  backRow: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  backText: {
    ...type.body,
    color: palette.textPrimary,
    fontWeight: "600",
  },
  heroCard: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  matchBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: 999,
    backgroundColor: palette.accent,
    ...type.caption,
    fontWeight: "700",
    color: palette.black,
  },
  heroBody: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  heroImage: {
    width: 132,
    height: 152,
    borderRadius: 16,
    backgroundColor: palette.offWhite,
  },
  heroMeta: {
    flex: 1,
    gap: 2,
  },
  productName: {
    ...type.title,
    color: palette.textPrimary,
    fontSize: 20,
    lineHeight: 24,
  },
  productDetail: {
    ...type.caption,
    color: palette.textSecondary,
  },
  score: {
    ...type.title,
    marginTop: 4,
    color: palette.textPrimary,
  },
  similarity: {
    ...type.caption,
    color: palette.textSecondary,
  },
  status: {
    ...type.caption,
    color: palette.success,
    fontWeight: "700",
  },
  priceRange: {
    ...type.body,
    color: palette.textPrimary,
    fontWeight: "700",
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  storeCard: {
    paddingHorizontal: spacing.md,
  },
  closestCard: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  closestLabel: {
    ...type.caption,
    color: palette.textSecondary,
    fontWeight: "600",
  },
  closestHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  closestName: {
    ...type.subtitle,
    color: palette.textPrimary,
  },
  closestCity: {
    ...type.caption,
    color: palette.textSecondary,
    marginTop: 2,
  },
  closestDistance: {
    ...type.caption,
    color: palette.success,
    fontWeight: "700",
  },
  closestHours: {
    ...type.caption,
    color: palette.textPrimary,
  },
  horizontal: {
    gap: spacing.sm,
    paddingRight: spacing.screen,
  },
});
