/**
 * finn
 * BackButton.tsx
 * created: 21/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { useNavigation, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import IconButton from "./ui/IconButton";

export default function BackButton() {
  const { canGoBack, back } = useRouter();
  const navigation = useNavigation();
  const [visible, setVisible] = useState(canGoBack());

  useEffect(() => {
    const unsubscribe = navigation.addListener("state", () => {
      setVisible(canGoBack());
    });

    return () => {
      unsubscribe();
    };
  }, [canGoBack, navigation]);

  if (!visible) return null;

  return <IconButton iconName="arrow-left" onPress={back} />;
}
