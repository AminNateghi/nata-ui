import { Button, Page } from "nata-ui";

export default function ButtonScreen() {
  return (
    <Page>
      <Button title="Disabled" disabled onPress={() => {}} />
      <Button title="Loading" loading onPress={() => {}} />

      <Button title="Default" onPress={() => {}} />
      <Button title="Default subtle" variant="subtle" onPress={() => {}} />
      <Button title="Default outline" variant="outline" onPress={() => {}} />
      <Button title="Default plain" variant="plain" onPress={() => {}} />

      <Button title="Gray" color="gray" onPress={() => {}} />
      <Button
        title="Gray subtle"
        color="gray"
        variant="subtle"
        onPress={() => {}}
      />
      <Button
        title="Gray outline"
        color="gray"
        variant="outline"
        onPress={() => {}}
      />
      <Button title="Default" color="gray" variant="plain" onPress={() => {}} />

      <Button title="Green" color="green" onPress={() => {}} />
      <Button
        title="Green subtle"
        color="green"
        variant="subtle"
        onPress={() => {}}
      />
      <Button
        title="Green outline"
        color="green"
        variant="outline"
        onPress={() => {}}
      />
      <Button
        title="Green plain"
        color="green"
        variant="plain"
        onPress={() => {}}
      />

      <Button title="Orange" color="orange" onPress={() => {}} />
      <Button
        title="Orange subtle"
        color="orange"
        variant="subtle"
        onPress={() => {}}
      />
      <Button
        title="Orange outline"
        color="orange"
        variant="outline"
        onPress={() => {}}
      />
      <Button
        title="Orange plain"
        color="orange"
        variant="plain"
        onPress={() => {}}
      />

      <Button title="Red" color="red" onPress={() => {}} />
      <Button
        title="Red subtle"
        color="red"
        variant="subtle"
        onPress={() => {}}
      />
      <Button
        title="Red outline"
        color="red"
        variant="outline"
        onPress={() => {}}
      />
      <Button
        title="Red plain"
        color="red"
        variant="plain"
        onPress={() => {}}
      />
    </Page>
  );
}
