import { ChevronsUpDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { states } from "@/lib/config";
import { Label } from "../../ui/label";
import { Drawer, DrawerContent, DrawerTrigger } from "../../ui/drawer";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "../../ui/command";
import { Button } from "../../ui/button";
import Image from "next/image";

const SelectState = ({
  showLabel = true,
  isProfile = false,
  open,
  setOpen,
  state,
  onSelect,
}: {
  showLabel?: boolean;
  isProfile?: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  state: string;
  onSelect: (state: string) => void;
}) => {
  return (
    <div className="space-y-1">
      {showLabel && (
        <Label htmlFor="state" className="font-medium text-foreground/70">
          استان
        </Label>
      )}
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger className="w-full" asChild>
          <Button
            variant="outline"
            className={cn(
              "flex items-center justify-between w-full bg-input border-input py-5",
              !state ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {state || "استان"}
            {isProfile ? (
              <Image src="/images/pen.png" alt="pen" width={17} height={17} />
            ) : (
              <ChevronsUpDown className="opacity-50" />
            )}
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <Command>
            <CommandInput placeholder="جستجوی استان..." className="h-9" />
            <CommandList>
              <CommandEmpty>استان پیدا نشد.</CommandEmpty>
              <CommandGroup>
                {states.map((stt, i) => (
                  <CommandItem key={i} value={stt.value} onSelect={onSelect}>
                    {stt.label}
                    <Check
                      className={cn("ml-auto", state === stt.value ? "opacity-100" : "opacity-0")}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default SelectState;
