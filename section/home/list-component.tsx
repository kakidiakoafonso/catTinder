import { Cat, useCats, useVoteCat } from "@/hooks";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { CatCard } from "./cat-card";
import { SwipepComponent, SwipeRef } from "./swiper-component";

export function CatList() {
  const { isLoading, isError, data } = useCats();
  const { mutate: vote } = useVoteCat();
  const [cats, setCats] = useState<Cat[]>([]);
  const swipeRef = useRef<SwipeRef>(null);

  useEffect(() => {
    if (data) {
      setCats(data);
    }
  }, [data]);

  if (isLoading) return <ActivityIndicator size="large" />;
  if (isError) return <Text>Error on loading cats</Text>;

  const onSwipeLeft = () => {
    setCats((prev) => prev.slice(1));
  };

  const onSwipeRight = (image_id: string) => {
    setCats((prev) => prev.slice(1));
    vote({ image_id, value: 1 });
  };

  if (cats.length === 0)
    return (
      <View style={styles.container}>
        <Text style={{ fontSize: 35 }}>No more cats </Text>;
      </View>
    );

  return (
    <View style={styles.container}>
      {cats.map((cat, index) => (
        <View
          key={cat.id}
          style={[
            styles.card,
            {
              zIndex: cats.length - index,
            },
          ]}
        >
          <SwipepComponent
            ref={swipeRef}
            onSwipeLeft={onSwipeLeft}
            onSwipeRight={() => onSwipeRight(cat.id)}
          >
            <CatCard
              name="Abyssinian"
              age={4}
              country="Egypt"
              imageUri={cat.url}
              onSwipeLeft={() => {
                // swipeRef.current?.swipeLeft();
                onSwipeLeft();
              }}
              onSwipeRight={() => {
                // swipeRef.current?.swipeRight();
                onSwipeRight(cat.id);
              }}
            />
          </SwipepComponent>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 400,
    height: 600,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  card: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    inset: 0,
  },
});
