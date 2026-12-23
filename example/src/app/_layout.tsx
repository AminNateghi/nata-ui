import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { NataProvider } from "nata-ui";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <NataProvider theme="blue" colorSchema={theme.dark ? "dark" : "light"}>
      <ThemeProvider value={theme}>
        <AnimatedSplashOverlay />
        <AppTabs />
      </ThemeProvider>
    </NataProvider>
  );
}
