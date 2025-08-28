// import { Dimensions } from "react-native";
// import { PanGestureHandler } from "react-native-gesture-handler";
// import Animated, {
//   runOnJS,
//   useAnimatedGestureHandler,
//   useAnimatedStyle,
//   useSharedValue,
//   withSpring,
// } from "react-native-reanimated";
// import { AnimatedLabel } from "./animated-label";

// const { width } = Dimensions.get("window");
// const SWIPE_THRESHOLD = 120;

// type Props = {
//   onSwipeLeft: () => void;
//   onSwipeRight: () => void;
//   children: React.ReactNode;
// };
// export function SwipepComponent({
//   children,
//   onSwipeLeft,
//   onSwipeRight,
// }: Props) {
//   const translateX = useSharedValue(0);
//   const translateY = useSharedValue(0);

//   const handleSwipeComplete = (direction: "left" | "right" | null) => {
//     translateX.value = 0;
//     translateY.value = 0;

//     if (direction === "left") onSwipeLeft();
//     if (direction === "right") onSwipeRight();
//   };

//   const gestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       translateX.value = event.translationX;
//       translateY.value = event.translationY;
//     },
//     onEnd: () => {
//       const direction = translateX.value > 0 ? "right" : "left";
//       if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
//         translateX.value = withSpring(
//           translateX.value > 0 ? width * 1.5 : -width * 1.5,
//           { stiffness: 120, damping: 15 },
//           () => runOnJS(handleSwipeComplete)(direction)
//         );
//       } else {
//         translateX.value = withSpring(0);
//         translateY.value = withSpring(0);
//       }
//     },
//   });

//   const topCardStyle = useAnimatedStyle(() => ({
//     transform: [
//       { translateX: translateX.value },
//       { translateY: translateY.value },
//       { rotate: `${translateX.value / 20}deg` },
//     ],
//   }));

//   const swipeLeft = () => {
//     translateX.value = withSpring(
//       -width * 1.5,
//       { stiffness: 120, damping: 15 },
//       () => {
//         runOnJS(handleSwipeComplete)("left");
//       }
//     );
//   };

//   const swipeRight = () => {
//     translateX.value = withSpring(
//       width * 1.5,
//       { stiffness: 120, damping: 15 },
//       () => {
//         runOnJS(handleSwipeComplete)("right");
//       }
//     );
//   };

//   return (
//     <PanGestureHandler onGestureEvent={gestureHandler}>
//       <Animated.View style={topCardStyle}>
//         <AnimatedLabel translateX={translateX} />
//         {children}
//       </Animated.View>
//     </PanGestureHandler>
//   );
// }

import React, { forwardRef, useImperativeHandle } from "react";
import { Dimensions } from "react-native";
import { PanGestureHandler } from "react-native-gesture-handler";
import Animated, {
    runOnJS,
    useAnimatedGestureHandler,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import { AnimatedLabel } from "./animated-label";

const { width } = Dimensions.get("window");
const SWIPE_THRESHOLD = 120;

type Props = {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  children: React.ReactNode;
};

export type SwipeRef = {
  swipeLeft: () => void;
  swipeRight: () => void;
};

// eslint-disable-next-line react/display-name
export const SwipepComponent = forwardRef<SwipeRef, Props>(
  ({ children, onSwipeLeft, onSwipeRight }, ref) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const handleSwipeComplete = (direction: "left" | "right" | null) => {
      translateX.value = 0;
      translateY.value = 0;

      if (direction === "left") onSwipeLeft();
      if (direction === "right") onSwipeRight();
    };

    const gestureHandler = useAnimatedGestureHandler({
      onActive: (event) => {
        translateX.value = event.translationX;
        translateY.value = event.translationY;
      },
      onEnd: () => {
        const direction = translateX.value > 0 ? "right" : "left";
        if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
          translateX.value = withSpring(
            translateX.value > 0 ? width * 1.5 : -width * 1.5,
            { stiffness: 120, damping: 15 },
            () => runOnJS(handleSwipeComplete)(direction)
          );
        } else {
          translateX.value = withSpring(0);
          translateY.value = withSpring(0);
        }
      },
    });

    const topCardStyle = useAnimatedStyle(() => ({
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${translateX.value / 20}deg` },
      ],
    }));

    // Expor funções para o pai
    useImperativeHandle(ref, () => ({
      swipeLeft: () => {
        console.log('swipeLeft called');
        translateX.value = withSpring(
          -width * 1.5,
          { stiffness: 120, damping: 15 },
          () => runOnJS(handleSwipeComplete)("left")
        );
      },
      swipeRight: () => {
        console.log('swipeRight called');
        translateX.value = withSpring(
          width * 1.5,
          { stiffness: 120, damping: 15 },
          () => runOnJS(handleSwipeComplete)("right")
        );
      },
    }));

    return (
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={topCardStyle}>
          <AnimatedLabel translateX={translateX} />
          {children}
        </Animated.View>
      </PanGestureHandler>
    );
  }
);
