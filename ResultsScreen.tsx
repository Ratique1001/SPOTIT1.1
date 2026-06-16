import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Screen } from "@/components/Screen";
import { colors, radius, spacing } from "@/lib/theme";

export function ResultsScreen() {
  const navigation = useNavigation();

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.hero}>
        <AppText variant="heading" color={colors.white}>
          Results
        </AppText>
        <AppText variant="body" color={colors.white} style={styles.centerText}>
          Placeholder for future exact match, price ladder, alternatives, Buy,
          and Save.
        </AppText>
      </View>

      <View style={styles.card}>
        <AppText variant="caption" color={colors.gray500}>
          Future Result Card
        </AppText>
        <AppText variant="heading">Exact or Closest Match</AppText>
        <AppText variant="body" color={colors.gray700}>
          Cheapest, exact/closest, premium, and similar alternatives will render
          here after the spot pipeline exists.
        </AppText>
      </View>

      <Button onPress={() => navigation.goBack()}>Back to Camera</Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg
  },
  hero: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 260,
    borderRadius: radius.lg,
    backgroundColor: colors.black,
    padding: spacing.lg
  },
  centerText: {
    marginTop: spacing.sm,
    textAlign: "center"
  },
  card: {
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
    padding: spacing.lg
  }
});
