/**
 * finn
 * TransferScreen.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import AmountInput from "@/components/AmountInput";
import { Text, View } from "react-native";

export default function TransferScreen() {
  return (
    <View className="flex-1 py-8">
      <Text className="text font-bold">Amount</Text>
      <AmountInput className="mt-1" />
    </View>
  );
}
