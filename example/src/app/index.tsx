import { Button, Page } from "nata-ui";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <Page>
      <Button title="Input" onPress={() => router.push("/input-screen")} />
      <Button
        title="Input Number"
        onPress={() => router.push("/input-number-screen")}
      />
      <Button title="Card" onPress={() => router.push("/card-screen")} />
      <Button title="Text" onPress={() => router.push("/text-screen")} />
      <Button title="Button" onPress={() => router.push("/button-screen")} />
      <Button
        title="FloatButton"
        onPress={() => router.push("/floatbutton-screen")}
      />
    </Page>
  );
}
