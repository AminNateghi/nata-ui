import { Text as NativeText } from "react-native";
import { useNata } from "../../providers/theme-provider";
import type { TextProps } from "./Text.types";

export function Text({
  disabled,
  type = "default",
  mark,
  underline,
  strong,
  italic,
  strikethrough,
  children,
  style,
}: TextProps) {
  const { palette, size, direction } = useNata();

  const getTextColor = () => {
    if (disabled) return palette.muted;

    let result = palette.text;
    switch (type) {
      case "default":
        result = palette.text;
        break;
      case "danger":
        result = palette.error;
        break;
      case "secondary":
        result = palette.secondary;
        break;
      case "success":
        result = palette.success;
        break;
      case "warning":
        result = palette.warning;
        break;

      default:
        result = palette.text;
        break;
    }
    return result;
  };

  return (
    <NativeText
      style={[
        {
          color: getTextColor(),
          fontSize: size.fontSize,
          lineHeight: 23,
          writingDirection: direction,
          backgroundColor: mark ? palette.mark : undefined,
          textDecorationLine: underline
            ? "underline"
            : strikethrough
              ? "line-through"
              : undefined,
          textDecorationColor: getTextColor(),
          fontWeight: strong ? "bold" : undefined,
          fontStyle: italic ? "italic" : "normal",
        },
        style,
      ]}
    >
      {children}
    </NativeText>
  );
}
