import { Input, Page } from "nata-ui";
import { useState } from "react";
import { SettingsIcon } from "lucide-react-native";

export default function InputScreen() {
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
    </Page>
  );
}
