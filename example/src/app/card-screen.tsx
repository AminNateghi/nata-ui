import { Card, Page, Text } from "nata-ui";

export default function CardScreen() {
  return (
    <Page>
      <Card>
        <Text>Line 1</Text>
        <Text>Line 2</Text>
        <Text>Line 3</Text>
      </Card>
      <Card title="Card" titleSize="small">
        <Text>Card With Small Title</Text>
      </Card>
      <Card title="Card" titleSize="large">
        <Text>Card With Large Title</Text>
      </Card>
    </Page>
  );
}
