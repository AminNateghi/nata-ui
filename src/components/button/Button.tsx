import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import type { ButtonProps } from "./Button.types";
import { useNata } from "../../providers/theme-provider";
import { Text } from "../text";

export function Button({
  title,
  onPress,
  variant = "solid",
  color = "blue",
  loading,
  disabled,
  style,
}: ButtonProps) {
  const { palette, size } = useNata();

  const Palette = {
    gray: palette.secondary,
    blue: palette.primary,
    green: palette.success,
    orange: palette.warning,
    red: palette.error,
  };

  const baseColor = Palette[color];
  const foregroundColor = variant === "solid" ? "#ffffff" : baseColor;

  const variantStyles = {
    solid: {
      backgroundColor: baseColor,
      borderColor: baseColor,
      borderWidth: 1,
    },
    subtle: {
      backgroundColor: `${baseColor}20`, // Appends alpha for 12% opacity
      borderColor: "transparent",
      borderWidth: 1,
    },
    outline: {
      backgroundColor: "transparent",
      borderColor: baseColor,
      borderWidth: 1,
    },
    plain: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      borderWidth: 1,
    },
  }[variant];

  return (
    <Pressable
      style={({ pressed }) => [
        variantStyles,
        {
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: size.paddingHorizontal,
          height: size.height,
          borderRadius: size.borderRadius,
        },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color={foregroundColor} />
      ) : (
        <Text style={{ color: foregroundColor, fontSize: size.fontSize }}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.3,
  },
});
