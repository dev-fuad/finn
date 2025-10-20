/**
 * finn
 * HomeScreen.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import BankingCard from "@/components/BankingCard";
import IconButton from "@/components/ui/IconButton";
import { Link } from "expo-router";
import { View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 align-center justify-center">
      <BankingCard
        cardNumber="**** **** **** 1234"
        cardHolder="Fuad Mohd. Firoz"
        expiryDate="12/25"
      />
      <View className="flex-row gap-4 justify-center mt-8">
        <Link href="/transfer" asChild>
          <IconButton iconName="send" />
        </Link>
        <IconButton iconName="trello" />
        <IconButton iconName="info" />
      </View>
    </View>
  );
}
