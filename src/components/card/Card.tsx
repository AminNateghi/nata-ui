import { View } from "react-native";
import type { CardProps } from "./Card.types";
import { Text } from "../text";
import { useNata } from "../../providers/theme-provider";

export function Card({
  title,
  titleSize = "default",
  children,
  style,
}: CardProps) {
  const { palette, size } = useNata();

  const getTitleSize = () => {
    let resultSize = size.fontSize;
    switch (titleSize) {
      case "large":
        resultSize = size.fontSize + 2;
        break;
      case "small":
        resultSize = size.fontSize - 2;
        break;
      default:
        resultSize = size.fontSize;
        break;
    }
    return resultSize;
  };

  return (
    <View
      style={[
        {
          backgroundColor: palette.surface,
          borderRadius: size.borderRadius,
          padding: size.paddingHorizontal,
          gap: size.paddingVertical,
        },
        style,
      ]}
    >
      {title && (
        <Text
          style={{
            color: palette.text,
            fontSize: getTitleSize(),
            paddingBottom: 5,
          }}
        >
          {title}
        </Text>
      )}
      {children}
    </View>
  );
}
