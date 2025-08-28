import AntDesign from "@expo/vector-icons/AntDesign";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type CatCardProps = {
  name: string;
  age: number;
  country: string;
  imageUri: string;
  onSwipeLeft: VoidFunction;
  onSwipeRight: VoidFunction;
};
export function CatCard({
  name,
  age,
  country,
  imageUri,
  onSwipeLeft,
  onSwipeRight,
}: CatCardProps) {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.image}
        source={{ uri: imageUri }}
        resizeMethod="auto"
        resizeMode="cover"
      >
        <View style={styles.detail}>
          <View style={styles.nameAgeContainer}>
            <Text style={styles.nameAge}>{name}</Text>
            <Text style={styles.nameAge}>{age}</Text>
          </View>
          <Text style={styles.country}>{country}</Text>
        </View>
      </ImageBackground>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={onSwipeLeft}>
          <AntDesign name="close" size={32} color="#E16359" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <AntDesign
            name="heart"
            size={32}
            color="#6BD88E"
            onPress={onSwipeRight}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 343,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: 343,
    height: 446,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  detail: {
    width: 307,
    height: 48,
    backgroundColor: "white",
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  nameAgeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  nameAge: {
    fontSize: 16,
    fontWeight: "700",
    color: "#434141",
  },
  country: {
    fontSize: 8,
    fontWeight: "700",
    color: "#BFBFC0",
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    width: 154,
    alignSelf: "center",
  },
  button: {
    width: 54,
    height: 54,
    backgroundColor: "white",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
