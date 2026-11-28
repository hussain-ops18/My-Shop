import { Text, View, StyleSheet } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello My Shop</Text>
      <Text style={styles.subtitle}>Manrope · English typography</Text>

      <Text style={styles.tamilTitle}>வணக்கம் · என் கடை</Text>
      <Text style={styles.tamilSubtitle}>Noto Sans Tamil · தமிழ் எழுத்து</Text>

      <View style={styles.swatches}>
        <View style={[styles.swatch, { backgroundColor: colors.primary }]} />
        <View style={[styles.swatch, { backgroundColor: colors.primarySoft }]} />
        <View style={[styles.swatch, { backgroundColor: colors.ink }]} />
        <View style={[styles.swatch, { backgroundColor: colors.muted }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.sm,
  },
  title: {
    fontFamily: fonts.en.bold,
    fontSize: 28,
    color: colors.ink,
  },
  subtitle: {
    fontFamily: fonts.en.medium,
    fontSize: 14,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  tamilTitle: {
    fontFamily: fonts.ta.bold,
    fontSize: 22,
    color: colors.primary,
  },
  tamilSubtitle: {
    fontFamily: fonts.ta.regular,
    fontSize: 14,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  swatches: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
});
