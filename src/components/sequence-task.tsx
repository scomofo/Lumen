import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

export type SequenceItem = {
  id: string;
  title: string;
  detail: string;
};

type Props = {
  prompt: string;
  items: SequenceItem[];
  answer: string[];
  render?: (id: string) => ReactNode;
  onCorrect?: () => void;
};

export function SequenceTask({ prompt, items, answer, render, onCorrect }: Props) {
  const [slots, setSlots] = useState<(string | null)[]>(() => answer.map(() => null));
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const byId = new Map(items.map((item) => [item.id, item]));
  const used = new Set(slots.filter((id): id is string => Boolean(id)));
  const filled = slots.every(Boolean);
  const correct = checked && slots.every((id, index) => id === answer[index]);

  function place(index: number) {
    setChecked(false);
    if (!picked) {
      setSlots((prev) => prev.map((id, i) => (i === index ? null : id)));
      return;
    }
    setSlots((prev) => {
      const next = prev.map((id) => (id === picked ? null : id));
      next[index] = picked;
      return next;
    });
    setPicked(null);
  }

  function check() {
    setChecked(true);
    if (slots.every((id, index) => id === answer[index])) onCorrect?.();
  }

  return (
    <div className="grid gap-6">
      <p className="max-w-2xl text-muted">{prompt}</p>
      <ol className="grid gap-2">
        {slots.map((id, index) => {
          const item = id ? byId.get(id) : undefined;
          const slotOk = checked && id === answer[index];
          const slotBad = checked && id !== answer[index];
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => place(index)}
                className={cn(
                  "press flex min-h-16 w-full items-center gap-4 rounded-lg border px-4 py-3 text-left",
                  slotOk && "border-accent bg-surface",
                  slotBad && "border-miss bg-surface",
                  !checked && "border-line bg-surface",
                )}
              >
                <span className="w-6 shrink-0 text-sm text-faint tabular-nums">{index + 1}</span>
                {item && render ? <span className="shrink-0">{render(item.id)}</span> : null}
                <span className="min-w-0">
                  <span className="block font-medium">{item ? item.title : "Empty step"}</span>
                  <span className="block text-sm text-muted">
                    {item
                      ? item.detail
                      : picked
                        ? "Place the selected stage"
                        : "Select a stage below, then tap here"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className={render ? "sequence-gallery" : "flex flex-wrap gap-2"}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={picked === item.id}
            disabled={used.has(item.id)}
            onClick={() => setPicked((current) => (current === item.id ? null : item.id))}
            className={cn(
              render
                ? "phase-preview press text-sm disabled:opacity-35"
                : "press min-h-11 rounded-full border px-3 text-sm disabled:opacity-35",
              picked === item.id ? "border-ink bg-ink text-bg" : "border-line bg-surface text-ink",
            )}
          >
            {render ? render(item.id) : null}
            <span>{item.title}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button tone="inverse" disabled={!filled} onClick={check}>
          Check order
        </Button>
        <Button
          tone="quiet"
          onClick={() => {
            setSlots(answer.map(() => null));
            setPicked(null);
            setChecked(false);
          }}
        >
          Clear
        </Button>
        {checked ? (
          <p className={correct ? "text-sm text-accent" : "text-sm text-miss"}>
            {correct
              ? "That order is right."
              : "Not yet. Read each line and try the sequence again."}
          </p>
        ) : null}
      </div>
    </div>
  );
}
