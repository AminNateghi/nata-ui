import { Platform } from "react-native";
import { WebBadge } from "@/components/web-badge";
import { Input, Page, Text } from "nata-ui";
import { useState } from "react";
import { SettingsIcon } from "lucide-react-native";

export default function HomeScreen() {
  const [value, setValue] = useState("");
  const [email, setEmail] = useState("");

  return (
    <Page>
      <Input
        label="Name"
        value={value}
        onChangeText={setValue}
        placeholder="Enter your name"
      />

      <Input editable={false} placeholder="disabled" />

      <Input
        label="Email address"
        placeholder="name@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        error={"Please enter a valid email address"}
        helper="We will never share your email."
      />

      <Input
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
        containerStyle={{ marginTop: 20 }}
      />
      <Input
        label="With Icon"
        placeholder="start element"
        startElement={<SettingsIcon />}
      />
      <Input placeholder="end element" endElement={<SettingsIcon />} />
      <Input
        placeholder="both element"
        startElement={<SettingsIcon />}
        endElement={<SettingsIcon />}
      />

      <Text>Nata UI (default)</Text>
      <Text type="secondary">Nata UI (secondary)</Text>
      <Text type="danger">Nata UI (danger)</Text>
      <Text type="success">Nata UI (success)</Text>
      <Text type="warning">Nata UI (warning)</Text>
      <Text disabled>Nata UI (disabled)</Text>
      <Text mark>Nata UI (mark)</Text>
      <Text strong>Nata UI (strong)</Text>
      <Text underline>Nata UI (underline)</Text>
      <Text strikethrough>Nata UI (strikethrough)</Text>
      <Text italic>Nata UI (italic)</Text>
      <Text strong italic underline>
        Nata UI (strong italic underline)
      </Text>

      {Platform.OS === "web" && <WebBadge />}
    </Page>
  );
}
