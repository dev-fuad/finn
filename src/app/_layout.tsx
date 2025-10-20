/**
 * finn
 * _layout.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import "@/global.css";

import BackButton from "@/components/BackButton";
import Navbar from "@/components/Navbar";
import ThemeSwitch from "@/components/ThemeSwitch";
import { Slot } from "expo-router";
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StyledSafeAreaView className="flex-1 bg-white dark:bg-black p-4">
        <Navbar>
          <ThemeSwitch />
          <BackButton />
        </Navbar>
        <Slot />
        <Text className="text text-sm text-center">©️ 2025 Fuad</Text>
      </StyledSafeAreaView>
    </SafeAreaProvider>
  );
}
