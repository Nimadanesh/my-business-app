import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PreInvoiceOption } from "../Data";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import TheImage from "@/components/TheImage";

interface PreInvoiceOptionsProps {
  items: any;
  selectedItem: PreInvoiceOption | undefined;
  onSelect: (item: any) => void;
  withOtherOptions?: boolean;
  onOtherOptions?: () => void;
}

export const PreInvoiceOptions = ({
  items,
  selectedItem,
  onSelect,
  withOtherOptions,
  onOtherOptions,
}: PreInvoiceOptionsProps) => {
  return (
    <div className="max-h-[30rem] overflow-y-auto p-1">
      <RadioGroup
        value={selectedItem?.id}
        className="flex flex-col gap-4"
        defaultValue="option-one"
        dir="rtl"
      >
        {items?.map((item: any, index: number) => (
          <div
            key={index}
            className={cn(
              "flex items-center gap-3 cursor-pointer bg-muted p-4 rounded-lg",
              selectedItem?.id === item?.id ? "ring-1 ring-primary" : "",
            )}
            onClick={() => {
              onSelect(item);
            }}
          >
            <RadioGroupItem className="hidden" value={item.id} id={item.id} />
            <Label
              className={cn("w-full flex items-center justify-between leading-6")}
              htmlFor={item.id}
            >
              <p>{item.title}</p>
              <TheImage image={item.image} className="w-[100px] min-h-[80px] h-auto" />
            </Label>
          </div>
        ))}
        {withOtherOptions && (
          <div
            className={cn("flex items-center gap-3 cursor-pointer bg-muted p-4 rounded-lg")}
            onClick={() => {
              onOtherOptions?.();
            }}
          >
            <RadioGroupItem className="hidden" value={"other"} id={"other"} />
            <Label
              className={cn("w-full flex items-center justify-center leading-6")}
              htmlFor={"other"}
            >
              <p>{"سایر"}</p>
            </Label>
          </div>
        )}
      </RadioGroup>
    </div>
  );
};
