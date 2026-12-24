import { Input, InputNumber, Page } from "nata-ui";
import { useState } from "react";
import { SettingsIcon } from "lucide-react-native";

export default function InputScreen() {
  const [value, setValue] = useState(5);
  const [email, setEmail] = useState("");

  return (
    <Page>
      <InputNumber
        label="Count"
        value={3}
        onChange={setValue}
        min={1}
        max={10}
      />

      <InputNumber
        label="Disabled"
        value={3}
        onChange={setValue}
        min={1}
        max={10}
        disabled
      />
    </Page>
  );
}
