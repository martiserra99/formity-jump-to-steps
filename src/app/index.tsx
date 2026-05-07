import type { OnReturn } from "@formity/react";

import { useFormity } from "@formity/react";
import { useState, useCallback } from "react";

import type { Status, FormStatus } from "@/types/status";

import { Sidebar } from "../components/sidebar";
import { Submitted } from "../components/submitted";

import { steps, flow, type Schema } from "./flow";

export default function App() {
  const [status, setStatus] = useState<Status>({
    type: "form",
    submitting: false,
  });

  const onReturn = useCallback<OnReturn<Schema>>(async (output) => {
    setStatus({ type: "form", submitting: true });

    // Show output in the console
    console.log(output);

    // Simulate a network request
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setStatus({ type: "submitted" });
  }, []);

  if (status.type === "submitted") {
    return (
      <Submitted
        onStart={() => setStatus({ type: "form", submitting: false })}
      />
    );
  }

  return <Formity status={status} onReturn={onReturn} />;
}

interface FormityProps {
  status: FormStatus;
  onReturn: OnReturn<Schema>;
}

function Formity({ status, onReturn }: FormityProps) {
  const form = useFormity({
    flow,
    params: { status },
    history: false,
    onReturn,
  });

  return (
    <div className="color-scheme-dark flex min-h-svh">
      <Sidebar
        steps={steps}
        currentStep={0}
        completedSteps={0}
        onJump={() => {}}
      />
      <main className="flex flex-1 items-start justify-center overflow-y-auto px-16 py-20">
        {form}
      </main>
    </div>
  );
}
