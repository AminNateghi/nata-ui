import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import type { InputProps } from "./Input.types";
import { useNata } from "./../../providers/theme-provider";
import { Text } from "../text";

export function Input({
  label,
  error,
  helperText,
  containerStyle,
  inputStyle,
  fullWidth = true,
  editable = true,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const { palette, direction } = useNata();
  const [focused, setFocused] = useState(false);

  const hasError = Boolean(error);
  const isRtl = direction === "rtl";
  const writingDirection = isRtl ? "rtl" : "ltr";
  const textAlign = isRtl ? "right" : "left";

  return (
    <View
      style={[styles.container, fullWidth && styles.fullWidth, containerStyle]}
    >
      {label && (
        <Text
          style={[
            styles.label,
            { color: palette.text, writingDirection, textAlign },
          ]}
        >
          {label}
        </Text>
      )}

      <TextInput
        {...props}
        editable={editable}
        accessibilityLabel={props.accessibilityLabel ?? label}
        accessibilityState={{
          disabled: !editable,
        }}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        placeholderTextColor={palette.textSecondary}
        underlineColorAndroid="transparent"
        style={[
          styles.input,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            color: palette.text,
            writingDirection,
            textAlign,
          },
          focused && { borderColor: palette.primary },
          hasError && { borderColor: palette.error },
          !editable && {
            backgroundColor: palette.muted,
            color: palette.textSecondary,
            opacity: 0.7,
          },
          inputStyle,
        ]}
      />

      {hasError ? (
        <Text
          style={[
            styles.errorText,
            { color: palette.error, writingDirection, textAlign },
          ]}
          accessibilityRole="alert"
        >
          {error}
        </Text>
      ) : helperText ? (
        <Text
          style={[
            styles.helperText,
            { color: palette.textSecondary, writingDirection, textAlign },
          ]}
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },

  fullWidth: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  input: {
    minHeight: 48,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#111827",
  },

  helperText: {
    fontSize: 12,
    color: "#6B7280",
  },

  errorText: {
    fontSize: 12,
    color: "#DC2626",
  },
});
