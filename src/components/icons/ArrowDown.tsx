import React from "react";
import { IconProps } from "./IconsType";

export default function ArrowDown({ width = 9, height = 16, fill = "#FCFCFD" }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 9 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.25022 7.96865C0.25022 7.77665 0.323191 7.58462 0.470191 7.43862L7.47019 0.438622C7.76319 0.145622 8.23823 0.145622 8.53123 0.438622C8.82423 0.731622 8.82423 1.20666 8.53123 1.49966L2.06126 7.96963L8.53123 14.4396C8.82423 14.7326 8.82423 15.2076 8.53123 15.5006C8.23823 15.7936 7.76319 15.7936 7.47019 15.5006L0.470191 8.50063C0.323191 8.35263 0.25022 8.16065 0.25022 7.96865Z"
        fill={fill}
      />
    </svg>
  );
}
