import { StarIcon, TinderIcon } from "@/components";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export function HomeTab() {
  const [active, setActive] = React.useState<"tinder" | "star">("tinder");
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: active === "tinder" ? "#FFFFFF" : "transpatent" },
        ]}
        onPress={() => setActive("tinder")}
      >
        <TinderIcon />
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: active === "star" ? "#FFFFFF" : "transpatent" },
        ]}
        onPress={() => setActive("star")}
      >
        <StarIcon />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 84,
    height: 28,
    backgroundColor: "#E3E3E4",
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  button: {
    width: 40,
    height: 24,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
});
