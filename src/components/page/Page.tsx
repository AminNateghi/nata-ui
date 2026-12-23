import { ScrollView } from "react-native";
import { useNata } from "../../providers/theme-provider";
import { SafeAreaView } from "react-native-safe-area-context";
import type { PageProps } from "./Page.types";
import { Text } from "../text";

export function Page({ title, children }: PageProps) {
  const { palette, direction } = useNata();

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: palette.background,
        direction: direction,
      }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 18, gap: 16, paddingBottom: 36 }}
      >
        {title ? (
          <Text style={{ fontSize: 26, fontWeight: "700" }}>{title}</Text>
        ) : null}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
