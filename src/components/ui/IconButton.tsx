/**
 * finn
 * IconButton.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import Feather from "@expo/vector-icons/Feather";
import { Pressable, PressableProps } from "react-native";
import { useUniwind } from "uniwind";

export default function IconButton({
  iconName,
  ...props
}: PressableProps & {
  iconName: keyof typeof Feather.glyphMap;
}) {
  const { theme } = useUniwind();
  return (
    <Pressable className="icon-button mt-8" {...props}>
      <Feather
        name={iconName}
        size={20}
        color={theme === "dark" ? "white" : "black"}
      />
    </Pressable>
  );
}
