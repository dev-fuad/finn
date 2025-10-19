/**
 * finn
 * _layout.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import ThemeSwitch from "@/components/ThemeSwitch";
import "@/global.css";

import { Slot } from "expo-router";
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StyledSafeAreaView className="flex-1 bg-white dark:bg-gray-900 p-4">
        <ThemeSwitch />
        <Slot />
        <Text className="text-center dark:text-white">©️ 2025 Fuad</Text>
      </StyledSafeAreaView>
    </SafeAreaProvider>
  );
}
