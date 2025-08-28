import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

export function StarIcon(props: SvgProps) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none" {...props}>
      <Path
        d="M8.112 1.66l2.06 4.173 4.607.674-3.333 3.246.787 4.587-4.12-2.167-4.12 2.167.786-4.587-3.333-3.246 4.606-.674 2.06-4.173z"
        fill="#BFBFC0"
        stroke="#BFBFC0"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
