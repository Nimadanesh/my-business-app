import React from "react";

interface ColorDisplayProps {
  colorName: string;
  colorValue: string;
}

export function ColorBadge({ colorName, colorValue }: ColorDisplayProps) {
  if (!colorName || !colorValue) return <></>;
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colorValue }} />
      <span className="text-muted-foreground text-sm font-medium">{colorName}</span>
    </div>
  );
}
