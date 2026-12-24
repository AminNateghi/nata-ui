import { FlashlightIcon } from "lucide-react-native";
import { FloatButton, useNata } from "nata-ui";
import { View } from "react-native";

export default function FloatButtonScreen() {
  const { palette } = useNata();
  return (
    <View style={{ flex: 1 }}>
      <FloatButton
        placement="topLeft"
        icon={<FlashlightIcon color={palette.text} />}
        onPress={() => {}}
      />
      <FloatButton
        placement="topRight"
        icon={<FlashlightIcon color={palette.text} />}
        color={palette.warning}
        onPress={() => {}}
      />
      <FloatButton
        placement="bottomLeft"
        icon={<FlashlightIcon color={palette.text} />}
        color={palette.success}
        onPress={() => {}}
      />
      <FloatButton
        placement="bottomRight"
        icon={<FlashlightIcon color={palette.text} />}
        color={palette.error}
        onPress={() => {}}
      />
    </View>
  );
}
