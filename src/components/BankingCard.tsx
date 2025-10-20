/**
 * finn
 * BankingCard.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { Text, View } from "react-native";

export default function BankingCard({
  cardNumber,
  cardHolder,
  expiryDate,
}: {
  cardNumber: string;
  cardHolder: string;
  expiryDate?: string;
}) {
  return (
    <View className="card">
      <Text className="text text-right">FiNN</Text>

      <Text className="text text-2xl font-bold mt-16">{cardNumber}</Text>
      <View className="flex-row justify-between mt-4">
        <View>
          <Text className="text text-sm">Card Holder</Text>
          <Text className="text font-medium">{cardHolder}</Text>
        </View>
        <View className={!expiryDate ? "hidden" : ""}>
          <Text className="text text-sm">Expires</Text>
          <Text className="text font-medium">{expiryDate}</Text>
        </View>
      </View>
    </View>
  );
}
