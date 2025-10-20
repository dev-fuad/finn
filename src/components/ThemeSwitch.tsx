/**
 * finn
 * ThemeSwitch.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import Feather from "@expo/vector-icons/Feather";
import { View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";
import IconButton from "./ui/IconButton";

const themes: {
  name: "light" | "dark";
  icon: keyof typeof Feather.glyphMap;
}[] = [
  { name: "light", icon: "sun" },
  { name: "dark", icon: "moon" },
];

export default function ThemeSwitch() {
  const { theme } = useUniwind();

  const t = themes.find((th) => th.name !== theme) || themes[0];

  return (
    <View className="flex-row justify-end gap-2 p-4">
      <IconButton iconName={t.icon} onPress={() => Uniwind.setTheme(t.name)} />
    </View>
  );
}
