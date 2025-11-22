import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export const MeasurementInput = ({
  decorator,
  title,
  value,
  setValue,
}: {
  decorator: string;
  title: string;
  value: any;
  setValue: any;
}) => (
  <div className="flex items-center">
    <div className="w-1/2 p-4 flex items-center relative">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        dir="ltr"
        type="number"
        className="border-white w-full"
      />
      <div className="absolute top-1/2  transform -translate-y-1/2 h-9 rounded-s-md px-3 bg-white text-background flex justify-center align-middle items-center">
        m
      </div>
    </div>
    <div className="w-1/2 p-4 text-center">
      <div>{decorator}</div>
      <Separator />
      <div>{title}</div>
    </div>
  </div>
);
