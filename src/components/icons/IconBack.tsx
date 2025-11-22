import React from "react";
import { IconProps } from "./IconsType";

export default function IconBack({ width = 16, height = 16, fill = "#FCFCFD" }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.175 7L6.575 1.4L8 1.90735e-06L16 8L8 16L6.575 14.6L12.175 9L1.90735e-06 9V7L12.175 7Z"
        fill={fill}
      />
    </svg>
  );
}
