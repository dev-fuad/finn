/**
 * finn
 * index.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import BankingCard from "@/components/BankingCard";
import { View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 align-center justify-center">
      <BankingCard
        cardNumber="**** **** **** 1234"
        cardHolder="Fuad Mohd. Firoz"
        expiryDate="12/25"
      />
    </View>
  );
}
