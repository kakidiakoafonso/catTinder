import { StyleSheet, Text } from "react-native";
import Animated, { Extrapolate, interpolate, useAnimatedStyle } from "react-native-reanimated";

export const AnimatedLabel = ({ translateX }: { translateX: Animated.SharedValue<number> }) => {
  const likeStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(translateX.value, [0, 120], [0, 1], Extrapolate.CLAMP),
      transform: [{ rotate: "-20deg" }],
    };
  });

  const nopeStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(translateX.value, [-120, 0], [1, 0], Extrapolate.CLAMP),
      transform: [{ rotate: "20deg" }],
    };
  });

  return (
    <>
      <Animated.View style={[styles.labelContainer, likeStyle]}>
        <Text style={[styles.labelText, styles.like]}>LIKE</Text>
      </Animated.View>
      <Animated.View style={[styles.labelContainer, nopeStyle]}>
        <Text style={[styles.labelText, styles.nope]}>NOPE</Text>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  labelContainer: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
  },
  labelText: {
    fontSize: 32,
    fontWeight: "bold",
    padding: 10,
    borderWidth: 2,
    borderRadius: 8,
  },
  like: {
    color: "green",
    borderColor: "green",
  },
  nope: {
    color: "red",
    borderColor: "red",
  },
});
