import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { I18nManager, useColorScheme } from "react-native";
import {
  defaultSize,
  type Palette,
  type Size,
  type Theme,
  themeBlue,
  themeOrange,
  themeRed,
} from "../theme";

export type ColorScheme = "light" | "dark" | "system";
export type ThemeName = "custom" | "blue" | "red" | "orange";
export type Direction = "rtl" | "ltr";

export type NataProviderProps = {
  colorSchema?: ColorScheme;
  colorScheme?: ColorScheme;
  theme?: ThemeName;
  customTheme?: Theme;
  direction?: Direction;
};

export type NataContextValue = {
  palette: Palette;
  size: Size;
  direction: Direction;
};

const AppContext = createContext<NataContextValue | null>(null);

type SystemDesign = {
  theme: Palette;
  size: Size;
};

function makePalette(
  dark: boolean,
  theme: ThemeName,
  customTheme?: Theme,
): SystemDesign {
  if (customTheme)
    return {
      theme: dark ? customTheme.dark : customTheme.light,
      size: customTheme?.size,
    };

  const selectedTheme =
    theme === "red" ? themeRed : theme === "orange" ? themeOrange : themeBlue;

  return {
    theme: dark ? selectedTheme.dark : selectedTheme.light,
    size: defaultSize,
  };
}

export function NataProvider({
  colorSchema,
  theme = "blue",
  customTheme,
  direction = "ltr",
  children,
}: PropsWithChildren & NataProviderProps) {
  const systemColorScheme = useColorScheme();
  const dark =
    colorSchema === "system"
      ? systemColorScheme === "dark"
      : colorSchema === "dark";

  useEffect(() => {
    I18nManager.allowRTL(true);
    if (I18nManager.isRTL !== (direction === "rtl")) {
      I18nManager.forceRTL(direction === "rtl");
    }
  }, [direction]);

  const selectedTheme = useMemo(
    () => makePalette(dark, theme, customTheme),
    [dark, theme, customTheme],
  );

  const value = useMemo<NataContextValue>(
    () => ({
      palette: selectedTheme.theme,
      size: selectedTheme.size,
      direction: direction,
    }),
    [direction, selectedTheme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useNata(): NataContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
