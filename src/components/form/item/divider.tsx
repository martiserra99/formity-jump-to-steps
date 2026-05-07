export interface Divider {
  type: "divider";
  text: string;
}

export function DividerView({ text }: Divider) {
  return (
    <div className="my-1 flex items-center gap-3 font-sans text-xs text-neutral-500 uppercase">
      <span className="h-px flex-1 bg-neutral-800" />
      {text}
      <span className="h-px flex-1 bg-neutral-800" />
    </div>
  );
}
