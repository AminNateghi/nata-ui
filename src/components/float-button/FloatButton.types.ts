import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";

export interface FloatButtonProps {
  icon: ReactNode;
  text?: string;
  color?: string;
  textPlacement?: "left" | "right";
  placement?: "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  style?: ViewStyle;
  onPress: () => void;
}
