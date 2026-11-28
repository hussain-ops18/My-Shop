export const colors = {
  bg: "#F7F5FC",
  primary: "#6F4FD8",
  primarySoft: "#ECE6FB",
  ink: "#1E1A2B",
  muted: "#6B6580",
  white: "#FFFFFF",
  danger: "#C93B52",
  glassBg: "rgba(255, 255, 255, 0.72)",
  glassBgFallback: "rgba(255, 255, 255, 0.90)",
  glassBorder: "rgba(111, 79, 216, 0.14)",
  glassShadow: "rgba(30, 26, 43, 0.08)",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const fonts = {
  en: {
    regular: "Manrope_400Regular",
    medium: "Manrope_500Medium",
    semibold: "Manrope_600SemiBold",
    bold: "Manrope_700Bold",
  },
  ta: {
    regular: "NotoSansTamil_400Regular",
    medium: "NotoSansTamil_500Medium",
    semibold: "NotoSansTamil_600SemiBold",
    bold: "NotoSansTamil_700Bold",
  },
} as const;

export const glassShadow = {
  shadowColor: colors.ink,
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 4,
} as const;
