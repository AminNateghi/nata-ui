import type { ViewProps, StyleProp, ViewStyle } from "react-native";

export interface PageProps extends Omit<ViewProps, "style"> {
  title?: string;

  containerStyle?: StyleProp<ViewStyle>;
}
