import { StyleSheet, Text, View } from "react-native";

export default function User() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>3</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontWeight: "700",
    fontSize: 126,
    color: "#BFBFC0",
  },
});
