import React, { useRef } from "react";
import Swiper from "react-native-deck-swiper";
import { CatCard } from "./cat-card";

const uri =
  "https://images.unsplash.com/photo-1602418013963-c1f017b3bb63?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJlYXV0aWZ1bCUyMGNhdHxlbnwwfHwwfHx8MA%3D%3D";

export function CatList() {
  const swiperRef = useRef<Swiper<any>>(null);

  const cards = [
    { id: 1, text: "Gato 1" },
    { id: 2, text: "Gato 2" },
    { id: 3, text: "Gato 3" },
    { id: 4, text: "Gato 3" },
    { id: 5, text: "Gato 3" },
    { id: 6, text: "Gato 3" },
    { id: 7, text: "Gato 3" },
    { id: 8, text: "Gato 3" },
    { id: 9, text: "Gato 3" },
    { id: 10, text: "Gato 3" },
    { id: 11, text: "Gato 3" },
    { id: 12, text: "Gato 3" },
  ];

  return (
    <Swiper
      ref={swiperRef}
      cards={cards}
      verticalSwipe={false}
      horizontalSwipe={true}
      renderCard={(card) => (
        <CatCard
          name="Nome"
          age={2}
          country="Angola"
          imageUri={uri}
          onSwipeLeft={() => swiperRef.current?.swipeLeft()}
          onSwipeRight={() => swiperRef.current?.swipeRight()}
        />
      )}
      stackSize={3}
    />
  );
}
