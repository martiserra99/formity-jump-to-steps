import { tv } from "tailwind-variants";
import { Check } from "lucide-react";

type State =
  | "current"
  | "currentCompleted"
  | "completed"
  | "remaining"
  | "remainingDisabled";

const buttonClasses = tv({
  base: "flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-left transition-all duration-200",
  variants: {
    state: {
      current: "cursor-pointer border-blue-500 bg-blue-500/20",
      currentCompleted: "cursor-pointer border-blue-500 bg-blue-500/20",
      completed: "cursor-pointer border-transparent hover:bg-neutral-800/50",
      remaining: "cursor-pointer border-transparent hover:bg-neutral-800/50",
      remainingDisabled: "border-transparent",
    },
  },
});

const squareClasses = tv({
  base: "flex size-6.5 shrink-0 items-center justify-center rounded-lg border transition-all duration-200",
  variants: {
    state: {
      current: "border-blue-500/40 bg-blue-500/20",
      currentCompleted: "border-blue-500/40 bg-blue-500/20",
      completed: "border-blue-500/30 bg-blue-500/10",
      remaining: "border-neutral-700 bg-neutral-950",
      remainingDisabled: "border-neutral-800 bg-neutral-950",
    },
  },
});

const numberClasses = tv({
  base: "text-xs leading-none font-bold transition-all duration-200",
  variants: {
    state: {
      current: "text-blue-400",
      remaining: "text-neutral-300",
      remainingDisabled: "text-neutral-500",
    },
  },
});

const labelClasses = tv({
  base: "text-sm font-semibold whitespace-nowrap transition-all duration-200",
  variants: {
    state: {
      current: "text-white",
      currentCompleted: "text-white",
      completed: "text-neutral-300",
      remaining: "text-neutral-300",
      remainingDisabled: "text-neutral-500",
    },
  },
});

const subtitleClasses = tv({
  base: "text-xs whitespace-nowrap transition-all duration-200",
  variants: {
    state: {
      current: "text-neutral-400",
      currentCompleted: "text-neutral-400",
      completed: "text-neutral-400",
      remaining: "text-neutral-400",
      remainingDisabled: "text-neutral-500",
    },
  },
});

interface ButtonProps {
  position: string;
  label: string;
  subtitle: string;
  state: State;
  onClick: () => void;
}

export function Button({
  position,
  label,
  subtitle,
  state,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "remainingDisabled"}
      className={buttonClasses({ state })}
    >
      <Square position={position} state={state} />
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className={labelClasses({ state })}>{label}</span>
        <span className={subtitleClasses({ state })}>{subtitle}</span>
      </div>
    </button>
  );
}

interface SquareProps {
  position: string;
  state: State;
}

function Square({ position, state }: SquareProps) {
  return (
    <div className={squareClasses({ state })}>
      {state === "currentCompleted" && (
        <Check className="size-3 text-blue-400" strokeWidth={3.5} />
      )}
      {state === "completed" && (
        <Check className="size-3 text-blue-500" strokeWidth={2.5} />
      )}
      {(state === "current" ||
        state === "remaining" ||
        state === "remainingDisabled") && (
        <span className={numberClasses({ state })}>{position}</span>
      )}
    </div>
  );
}
