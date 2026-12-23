export type Palette = {
  primary: string;
  secondary: string;

  background: string;
  surface: string;

  text: string;
  textSecondary: string;

  border: string;
  muted: string;
  mark: string;

  error: string;
  success: string;
  warning: string;
};

export type Size = {
  height: number;
  fontSize: number;
  borderWidth: number;
  borderRadius: number;
  marginVertical: number;
  marginHorizontal: number;
  paddingVertical: number;
  paddingHorizontal: number;
};

export const defaultSize: Size = {
  height: 48,
  fontSize: 14,
  borderWidth: 2,
  borderRadius: 8,
  marginVertical: 12,
  marginHorizontal: 12,
  paddingVertical: 8,
  paddingHorizontal: 8,
};

export type Theme = {
  light: Palette;
  dark: Palette;
  size: Size;
};

export const themeBlue: Theme = {
  light: {
    primary: "#2563EB",
    secondary: "#64748B",
    background: "#FFFFFF",
    surface: "#efefef",
    text: "#111827",
    textSecondary: "#6B7280",
    muted: "#E5E7EB",
    mark: "#ffe58fcc",
    border: "#D1D5DB",
    error: "#DC2626",
    success: "#16A34A",
    warning: "#D97706",
  },
  dark: {
    primary: "#1b48ab",
    secondary: "#94A3B8",
    background: "#111827",
    surface: "#1F2937",
    text: "#F9FAFB",
    textSecondary: "#D1D5DB",
    muted: "#374151",
    mark: "#ffe58fcc",
    border: "#5f6873",
    error: "#F87171",
    success: "#4ADE80",
    warning: "#FBBF24",
  },
  size: defaultSize,
};

export const themeRed: Theme = {
  light: {
    primary: "#DC2626",
    secondary: "#64748B",
    background: "#FFFFFF",
    surface: "#FFF7F7",
    text: "#111827",
    textSecondary: "#6B7280",
    muted: "#E5E7EB",
    mark: "#ffe58fcc",
    border: "#D1D5DB",
    error: "#B91C1C",
    success: "#16A34A",
    warning: "#F59E0B",
  },
  dark: {
    primary: "#EF4444",
    secondary: "#94A3B8",
    background: "#111827",
    surface: "#1F2937",
    text: "#F9FAFB",
    textSecondary: "#D1D5DB",
    muted: "#374151",
    mark: "#ffe58fcc",
    border: "#4B5563",
    error: "#F87171",
    success: "#4ADE80",
    warning: "#FBBF24",
  },
  size: defaultSize,
};

export const themeOrange: Theme = {
  light: {
    primary: "#EA580C",
    secondary: "#64748B",
    background: "#FFFFFF",
    surface: "#FFF8F1",
    text: "#111827",
    textSecondary: "#6B7280",
    muted: "#E5E7EB",
    mark: "#ffe58fcc",
    border: "#D1D5DB",
    error: "#DC2626",
    success: "#16A34A",
    warning: "#D97706",
  },
  dark: {
    primary: "#FB923C",
    secondary: "#94A3B8",
    background: "#111827",
    surface: "#1F2937",
    text: "#F9FAFB",
    textSecondary: "#D1D5DB",
    muted: "#374151",
    mark: "#ffe58fcc",
    border: "#4B5563",
    error: "#F87171",
    success: "#4ADE80",
    warning: "#FBBF24",
  },
  size: defaultSize,
};
