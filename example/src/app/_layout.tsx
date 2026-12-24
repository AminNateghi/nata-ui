import { DarkTheme, DefaultTheme, ThemeProvider, Tabs } from "expo-router";
import { AppWindowIcon, PackageIcon } from "lucide-react-native";
import { NataProvider } from "nata-ui";
import { useColorScheme } from "react-native";

export default function RootLayout() {
  // return <Stack />;
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <NataProvider theme="blue" colorSchema={theme.dark ? "dark" : "light"}>
      <ThemeProvider value={theme}>
        <Tabs
          screenOptions={{
            headerShown: true,
            animation: "fade",
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Nata UI",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="about-screen"
            options={{
              title: "About",
              tabBarIcon: ({ color, size }) => (
                <AppWindowIcon size={size} color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name="card-screen"
            options={{
              title: "Card",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />

          <Tabs.Screen
            name="input-screen"
            options={{
              title: "Input",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />

          <Tabs.Screen
            name="input-number-screen"
            options={{
              title: "Input Number",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />

          <Tabs.Screen
            name="button-screen"
            options={{
              title: "Button",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />

          <Tabs.Screen
            name="text-screen"
            options={{
              title: "Text",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />

          <Tabs.Screen
            name="floatbutton-screen"
            options={{
              title: "FloatButton",
              tabBarIcon: ({ color, size }) => (
                <PackageIcon size={size} color={color} />
              ),
              href: null,
            }}
          />
        </Tabs>
      </ThemeProvider>
    </NataProvider>
  );
}
