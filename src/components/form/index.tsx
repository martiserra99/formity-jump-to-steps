import type { DefaultValues, Resolver } from "react-hook-form";
import type { OnNext } from "@formity/react";

import { useForm, FormProvider } from "react-hook-form";

import { ItemView, type Item } from "./item";

interface FormProps<T extends Record<string, unknown>> {
  defaultValues: DefaultValues<T>;
  resolver: Resolver<T>;
  position: string;
  heading: string;
  message: string;
  content: Item[];
  buttons: {
    next: string;
    back: string | null;
  };
  onNext: OnNext<T>;
}

export function Form<T extends Record<string, unknown>>({
  defaultValues,
  resolver,
  position,
  heading,
  message,
  content,
  buttons,
  onNext,
}: FormProps<T>) {
  const form = useForm({ defaultValues, resolver });
  return (
    <form
      autoComplete="off"
      onSubmit={form.handleSubmit(onNext)}
      className="block w-full max-w-lg"
    >
      <FormProvider {...form}>
        <div className="mb-10">
          <div className="mb-2.5 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-sans text-xs font-bold text-blue-500 select-none">
            {position}
          </div>
          <h2 className="mb-2.5 font-sans text-3xl leading-tight font-bold text-white">
            {heading}
          </h2>
          <p className="mb-6 text-base leading-normal text-neutral-400">
            {message}
          </p>
          <div className="mb-8 flex flex-col gap-5">
            {content.map((item, i) => (
              <ItemView key={i} {...item} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-3">
            {buttons.back && (
              <button
                type="button"
                onClick={() => {}}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-neutral-500/20 px-6 py-3 font-sans text-sm leading-none font-semibold text-white transition-colors duration-150 not-disabled:hover:bg-neutral-500/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {buttons.back}
              </button>
            )}
            <button
              type="submit"
              className="ml-auto inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-sans text-sm leading-none font-semibold text-white transition-colors duration-150 not-disabled:hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {buttons.next}
            </button>
          </div>
        </div>
      </FormProvider>
    </form>
  );
}
