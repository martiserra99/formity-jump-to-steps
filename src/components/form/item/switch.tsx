import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import * as Label from "@radix-ui/react-label";
import * as RadixSwitch from "@radix-ui/react-switch";

export interface Switch {
  type: "switch";
  name: string;
  label: string;
  description: string;
}

export function SwitchView({ name, label, description }: Switch) {
  const id = useId();
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3.5 transition-[border-color,background-color]">
          <div className="flex flex-col gap-0.75">
            <Label.Root
              htmlFor={id}
              className="cursor-pointer text-sm font-medium text-neutral-200"
            >
              {label}
            </Label.Root>
            <span className="text-xs text-neutral-500">{description}</span>
          </div>
          <RadixSwitch.Root
            id={id}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="relative h-5.5 w-10 shrink-0 cursor-pointer rounded-full bg-neutral-800 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 data-[state=checked]:bg-blue-500"
          >
            <RadixSwitch.Thumb className="block h-4 w-4 translate-x-1 rounded-full bg-neutral-400 shadow-sm transition-transform duration-200 data-[state=checked]:translate-x-5 data-[state=checked]:bg-white" />
          </RadixSwitch.Root>
        </div>
      )}
    />
  );
}
