import React from "react";
import { IconProps } from "./IconsType";

export default function IconLightening({ width = 16, height = 16, fill = "#FCFCFD" }: IconProps) {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.4575 8.79748C15.3775 8.61648 15.1985 8.50048 15.0005 8.50048H10.5005V1.00048C10.5005 0.793478 10.3736 0.607483 10.1796 0.533483C9.98456 0.458483 9.76754 0.512472 9.62854 0.665472L0.628535 10.6655C0.496535 10.8125 0.462574 11.0225 0.543574 11.2035C0.623574 11.3845 0.802544 11.5005 1.00054 11.5005H5.50054V19.0005C5.50054 19.2075 5.62753 19.3935 5.82153 19.4675C5.88053 19.4895 5.94054 19.5005 6.00054 19.5005C6.13954 19.5005 6.27555 19.4425 6.37255 19.3345L15.3726 9.33448C15.5046 9.18848 15.5375 8.97748 15.4575 8.79748Z"
        fill="url(#paint0_linear_38_859)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_38_859"
          x1="15.5006"
          y1="0.5"
          x2="-2.98112"
          y2="15.0911"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0874E1" />
          <stop offset="1" stopColor="#A1FFFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}
