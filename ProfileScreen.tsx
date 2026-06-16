import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProductCard } from "@/components/product/ProductCard";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profileFavorites } from "@/data/mockData";
import { palette, radius, spacing, type } from "@/theme/tokens";

const settingsRows = [
  "Historial de búsquedas",
  "Tiendas cercanas",
  "Alertas de precio",
  "Tallas y preferencias",
  "Ayuda y soporte",
];

export function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
            }}
            style={styles.avatar}
          />
          <View style={styles.identityBlock}>
            <Text style={styles.name}>Santiago</Text>
            <Text style={styles.handle}>@santi.spotit</Text>
          </View>
        </View>

        <PremiumCard style={styles.statsCard}>
          <Stat label="Spoteos" value="28" />
          <Stat label="Favoritos" value="16" />
          <Stat label="Alertas" value="6" />
        </PremiumCard>

        <PremiumCard style={styles.alertCard}>
          <Text style={styles.alertTitle}>Price Alerts</Text>
          <Text style={styles.alertText}>
            Recibe notificaciones cuando tus productos guardados bajen de precio.
          </Text>
        </PremiumCard>

        <SectionHeader title="Favoritos" rightText="Ver todo" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontal}>
          {profileFavorites.map((favorite) => (
            <ProductCard
              key={favorite.id}
              title={favorite.name}
              subtitle={favorite.brand}
              price={favorite.price}
              image={{ uri: favorite.image }}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Preferencias" />
        <PremiumCard style={styles.settingsCard}>
          {settingsRows.map((row, index) => (
            <View
              key={row}
              style={[
                styles.settingsRow,
                index === settingsRows.length - 1 && styles.settingsRowLast,
              ]}
            >
              <Text style={styles.settingsLabel}>{row}</Text>
              <Text style={styles.settingsArrow}>›</Text>
            </View>
          ))}
        </PremiumCard>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: palette.white,
  },
  identityBlock: {
    gap: 2,
  },
  name: {
    ...type.title,
    color: palette.textPrimary,
  },
  handle: {
    ...type.body,
    color: palette.textSecondary,
  },
  statsCard: {
    paddingVertical: spacing.md,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  stat: {
    alignItems: "center",
    gap: 3,
  },
  statValue: {
    ...type.title,
    color: palette.textPrimary,
  },
  statLabel: {
    ...type.caption,
    color: palette.textSecondary,
  },
  alertCard: {
    padding: spacing.lg,
    backgroundColor: palette.white,
  },
  alertTitle: {
    ...type.subtitle,
    color: palette.textPrimary,
    marginBottom: spacing.xs,
  },
  alertText: {
    ...type.body,
    color: palette.textSecondary,
  },
  horizontal: {
    gap: spacing.sm,
    paddingRight: spacing.screen,
  },
  settingsCard: {
    paddingHorizontal: spacing.md,
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
    paddingVertical: spacing.md,
  },
  settingsRowLast: {
    borderBottomWidth: 0,
  },
  settingsLabel: {
    ...type.body,
    color: palette.textPrimary,
  },
  settingsArrow: {
    ...type.subtitle,
    color: palette.textSecondary,
    marginTop: -2,
  },
});
