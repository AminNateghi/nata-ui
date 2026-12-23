import { Platform } from "react-native";
import { WebBadge } from "@/components/web-badge";
import { Button, Card, Input, Page, Text } from "nata-ui";
import { useState } from "react";
import { SettingsIcon } from "lucide-react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  const [value, setValue] = useState("");
  const [email, setEmail] = useState("");

  return (
    <Page>
      <Button title="Input" onPress={() => router.push("/input-screen")} />
      <Button title="Card" onPress={() => router.push("/card-screen")} />
      {/* <Button title="Button" onPress={() => router.push('/button-screen')} /> */}
      <Button title="Text" onPress={() => router.push("/text-screen")} />
    </Page>
  );
}
