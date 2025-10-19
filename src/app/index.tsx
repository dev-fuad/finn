/**
 * finn
 * index.tsx
 * created: 19/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Home</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
