import { Pressable, StyleSheet } from "react-native";
import type { FloatButtonProps } from "./FloatButton.types";
import { useNata } from "../../providers/theme-provider";
import { Text } from "../text";

export function FloatButton({
  text,
  color,
  placement = "bottomLeft",
  style,
  icon: Icon,
  textPlacement = "left",
  onPress,
}: FloatButtonProps) {
  const { palette } = useNata();

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: color ?? palette.primary,
          borderColor: color ?? palette.primary,
        },
        text ? styles.buttonWithText : styles.button,
        placement === "topLeft" && styles.placementTopLeft,
        placement === "topRight" && styles.placementTopRight,
        placement === "bottomLeft" && styles.placementBottomLeft,
        placement === "bottomRight" && styles.placementBottomRight,
        pressed && styles.pressed,
        style,
      ]}
      onPress={onPress}
    >
      {textPlacement === "right" && text && (
        <Text style={{ color: palette.text }}>{text}</Text>
      )}
      {Icon}
      {textPlacement === "left" && text && (
        <Text style={{ color: palette.text }}>{text}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  placementTopRight: {
    right: 16,
    top: 16,
  },
  placementTopLeft: {
    left: 16,
    top: 16,
  },
  placementBottomRight: {
    right: 16,
    bottom: 16,
  },
  placementBottomLeft: {
    left: 16,
    bottom: 16,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    borderWidth: 1,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 2,
  },
  buttonWithText: {
    flexDirection: "row",
    height: 56,
    paddingLeft: 20,
    paddingRight: 20,
    borderRadius: 28,
    gap: 10,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 2,
  },
  pressed: {
    opacity: 0.8,
  },
});
