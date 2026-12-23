import { useState } from "react";
import { View, TextInput, StyleSheet, Platform } from "react-native";
import type { InputProps } from "./Input.types";
import { useNata } from "./../../providers/theme-provider";
import { Text } from "../text";

export function Input({
  label,
  error,
  helper,
  containerStyle,
  inputStyle,
  fullWidth = true,
  editable = true,
  startElement,
  endElement,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const { palette, size, direction } = useNata();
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

      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            borderWidth: size.borderWidth,
            borderColor: editable ? palette.border : palette.border + 20,
            borderRadius: size.borderRadius,
            backgroundColor: editable ? palette.surface : palette.muted,
            minHeight: size.height,
          },
          focused && { borderColor: palette.primary },
          hasError && { borderColor: palette.error },
        ]}
      >
        {startElement && (
          <View style={{ paddingHorizontal: size.paddingHorizontal }}>
            {startElement}
          </View>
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
            {
              flex: 1,
              fontSize: size.fontSize,
              backgroundColor: "transparent",
              borderColor: palette.border,
              color: palette.text,
              paddingHorizontal: size.paddingHorizontal,
              writingDirection,
              textAlign,
            },
            !editable && {
              color: palette.textSecondary,
            },
            inputStyle,
          ]}
        />
        {endElement && (
          <View style={{ paddingHorizontal: size.paddingHorizontal }}>
            {endElement}
          </View>
        )}
      </View>

      {hasError && (
        <Text
          style={[
            {
              fontSize: size.fontSize - 2,
              lineHeight: size.fontSize - 2,
              color: palette.error,
              writingDirection,
              textAlign,
            },
          ]}
          accessibilityRole="alert"
        >
          {error}
        </Text>
      )}
      {helper && (
        <Text
          style={[
            {
              fontSize: size.fontSize - 2,
              lineHeight: size.fontSize - 2,
              color: palette.textSecondary,
              writingDirection,
              textAlign,
            },
          ]}
        >
          {helper}
        </Text>
      )}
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
    flex: 1,
  },
});
