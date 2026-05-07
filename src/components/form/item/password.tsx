import { useId, useState } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import * as Label from "@radix-ui/react-label";

import { cn } from "@/lib/cn";

import { inputClasses, errorClasses } from "./classes";

export interface Password {
  type: "password";
  name: string;
  label: string;
  placeholder: string;
  optional?: boolean;
}

export function PasswordView({ name, label, placeholder, optional }: Password) {
  const id = useId();
  const { control, formState } = useFormContext();
  const error = formState.errors[name] as { message: string } | undefined;
  const [showPassword, setShowPassword] = useState(false);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex flex-col gap-2">
          <Label.Root
            htmlFor={id}
            className="block text-xs font-bold text-neutral-400 uppercase"
          >
            <>{label}</>
            {optional && (
              <span className="text-xs font-normal text-neutral-500 normal-case">
                {" "}
                — optional
              </span>
            )}
          </Label.Root>
          <div className="relative">
            <input
              id={id}
              type={showPassword ? "text" : "password"}
              placeholder={placeholder}
              className={cn(inputClasses({ error: Boolean(error) }), "pr-10")}
              {...field}
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-neutral-400 transition-colors hover:text-neutral-200"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {error && <span className={errorClasses()}>↳ {error.message}</span>}
        </div>
      )}
    />
  );
}
