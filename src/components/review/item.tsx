export interface Item {
  text: string;
  rows: { label: string; value: string }[];
}

export function ItemView({ text, rows }: Item) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800">
      <div className="border-b border-neutral-800 bg-neutral-950 px-4 py-2.5 font-sans text-xs font-bold text-neutral-400 uppercase">
        {text}
      </div>
      {rows.map(({ label, value }, i) => (
        <div
          key={i}
          className="flex items-center justify-between border-b border-neutral-900 bg-neutral-900 px-4 py-2.5 last:border-b-0"
        >
          <span className="shrink-0 pr-5 font-sans text-xs text-neutral-500 uppercase">
            {label}
          </span>
          <span className="text-right text-[13px] font-medium text-neutral-400">
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}
