import type { PropsWithChildren } from "react";
import type { ViewStyle } from "react-native";

export interface CardProps extends PropsWithChildren {
  title?: string;
  titleSize?: "default" | "small" | "large";
  style?: ViewStyle;
}
