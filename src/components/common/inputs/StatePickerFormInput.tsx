import { UseFormReturn } from "react-hook-form";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import SelectState from "@/components/common/inputs/SelectState";

const StatePickerFormInput = ({
  showLabel,
  form,
  openStatePicker,
  setOpenStatePicker,
}: {
  showLabel?: boolean;
  form: UseFormReturn<any>;
  openStatePicker: boolean;
  setOpenStatePicker: (open: boolean) => void;
}) => {
  return (
    <FormField
      control={form.control}
      name="state"
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <SelectState
              showLabel={showLabel}
              open={openStatePicker}
              setOpen={setOpenStatePicker}
              state={field.value}
              onSelect={(value) => {
                form.setValue("state", value);
                setOpenStatePicker(false);
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default StatePickerFormInput;
