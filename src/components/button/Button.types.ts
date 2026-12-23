import type { ViewStyle } from "react-native";

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "solid" | "subtle" | "outline" | "plain";
  color?: "gray" | "red" | "green" | "blue" | "orange";
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}
