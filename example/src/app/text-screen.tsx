import { Page, Text } from "nata-ui";

export default function HomeScreen() {
  return (
    <Page>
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
    </Page>
  );
}
