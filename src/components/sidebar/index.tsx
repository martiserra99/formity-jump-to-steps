import type { Steps, FormStep, ReviewStep } from "@/types/steps";

import { motion } from "motion/react";

import { Logo } from "./logo";
import { Button } from "./button";

interface SidebarProps {
  steps: Steps;
  currentStep: number;
  completedSteps: number;
  onJump: (step: number) => void;
}

export function Sidebar({
  steps,
  currentStep,
  completedSteps,
  onJump,
}: SidebarProps) {
  const forms = steps.slice(0, -1) as FormStep[];
  const review = steps[steps.length - 1] as ReviewStep;
  return (
    <aside className="sticky top-0 flex h-svh w-72 min-w-72 flex-col overflow-hidden border-r border-r-neutral-900 bg-neutral-950 px-5 py-9">
      <div className="mb-10 flex items-center gap-2.5 px-2">
        <div className="flex items-center text-blue-500">
          <Logo />
        </div>
        <span className="font-sans text-xs font-bold tracking-widest text-neutral-400 uppercase">
          Onboard
        </span>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {forms.map((step: FormStep, index) => (
          <Button
            key={step.id}
            position={String(index + 1).padStart(2, "0")}
            label={step.label}
            subtitle={step.subtitle}
            state={getState(index, currentStep, completedSteps)}
            onClick={() => onJump(index)}
          />
        ))}
        <Button
          position={String(forms.length + 1).padStart(2, "0")}
          label={review.label}
          subtitle={review.subtitle}
          state={getState(forms.length, currentStep, completedSteps)}
          onClick={() => onJump(forms.length)}
        />
      </nav>
      <div className="border-t border-neutral-800 pt-5">
        <div className="mb-2.5 flex justify-between font-sans text-xs text-neutral-500">
          <span className="uppercase">Progress</span>
          <span>{(completedSteps / forms.length) * 100}%</span>
        </div>
        <div className="h-0.75 overflow-hidden rounded-lg bg-neutral-800">
          <motion.div
            className="h-full w-full origin-left rounded-lg bg-blue-500"
            animate={{ scaleX: completedSteps / forms.length }}
            initial={false}
          />
        </div>
      </div>
    </aside>
  );
}

function getState(index: number, currentStep: number, completedSteps: number) {
  const isCurrent = index === currentStep;
  const isCompleted = index < completedSteps;
  const isNextToComplete = index === completedSteps;
  if (isCurrent && isCompleted) return "currentCompleted";
  if (isCurrent) return "current";
  if (isCompleted) return "completed";
  if (isNextToComplete) return "remaining";
  return "remainingDisabled";
}
