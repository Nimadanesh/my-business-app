import { IconProps } from "./IconsType";

export default function AngleLeftSmall({ width = 6, height = 10, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 6 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M4.99978 9.75002C4.80778 9.75002 4.61575 9.67705 4.46975 9.53005L0.46975 5.53005C0.17675 5.23705 0.17675 4.76202 0.46975 4.46902L4.46975 0.469018C4.76275 0.176018 5.23778 0.176018 5.53079 0.469018C5.82379 0.762018 5.82379 1.23705 5.53079 1.53005L2.06081 5.00002L5.53079 8.46999C5.82379 8.76299 5.82379 9.23803 5.53079 9.53103C5.38379 9.67703 5.19178 9.75002 4.99978 9.75002Z" />
    </svg>
  );
}
