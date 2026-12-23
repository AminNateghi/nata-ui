import type { TextInputProps } from "react-native";

export interface TextProps extends TextInputProps {
  disabled?: boolean;
  type?: "default" | "secondary" | "success" | "warning" | "danger";
  mark?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  strong?: boolean;
  italic?: boolean;
}
