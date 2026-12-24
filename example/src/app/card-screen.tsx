import { Card, Page, Text } from "nata-ui";

export default function CardScreen() {
  return (
    <Page>
      <Card>
        <Text>Line 1</Text>
        <Text>Line 2</Text>
        <Text>Line 3</Text>
      </Card>
      <Card title="Card small title" titleSize="small">
        <Text>Card Content</Text>
      </Card>
      <Card title="Card large title" titleSize="large">
        <Text>Card Content</Text>
      </Card>
    </Page>
  );
}
