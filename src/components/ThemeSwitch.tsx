/**
 * finn
 * ThemeSwitch.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { Pressable, Text, View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";

const themes: {
  name: "light" | "dark";
  label: string;
  icon: string;
}[] = [
  { name: "light", label: "Light", icon: "☀️" },
  { name: "dark", label: "Dark", icon: "🌙" },
];

export default function ThemeSwitch() {
  const { theme } = useUniwind();

  const t = themes.find((th) => th.name !== theme) || themes[0];

  return (
    <View className="flex-row justify-end gap-2 p-4">
      <Pressable
        key={t.name}
        onPress={() => Uniwind.setTheme(t.name)}
        className={`
          px-4 py-2 rounded-lg
          ${theme === t.name ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-700"}
        `}
      >
        <Text>
          {t.icon} {t.label}
        </Text>
      </Pressable>
    </View>
  );
}
