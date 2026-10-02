import { CellPlansFigure } from "@/components/lesson-figures";
import { useState } from "react";
import { Button, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

type Bin = "pro" | "euk" | "both";

const traits: { id: string; label: string; answer: Bin; why: string }[] = [
  { id: "mem", label: "Plasma membrane", answer: "both", why: "Every cell has one." },
  {
    id: "ribo",
    label: "Ribosomes",
    answer: "both",
    why: "Both build proteins, though the ribosomes differ in size.",
  },
  {
    id: "nuc",
    label: "Nucleus",
    answer: "euk",
    why: "A membrane around the chromosomes is the eukaryotic plan.",
  },
  {
    id: "noid",
    label: "Nucleoid",
    answer: "pro",
    why: "Bacterial and archaeal DNA sits in the cytosol, in the nucleoid.",
  },
  {
    id: "mito",
    label: "Mitochondria",
    answer: "euk",
    why: "Membrane-bound organelles are eukaryotic.",
  },
  {
    id: "circ",
    label: "Typical main bacterial chromosome",
    answer: "pro",
    why: "The typical bacterial chromosome is one circular DNA molecule.",
  },
  {
    id: "lin",
    label: "Eukaryotic nuclear chromosomes",
    answer: "euk",
    why: "Eukaryotic nuclear chromosomes are linear and associated with histones. Organellar DNA is a separate comparison.",
  },
  {
    id: "pep",
    label: "Peptidoglycan wall",
    answer: "pro",
    why: "Typical of bacteria. Archaeal walls are different, and animal cells have none.",
  },
];

const bins: { id: Bin; label: string }[] = [
  { id: "pro", label: "Prokaryote" },
  { id: "euk", label: "Eukaryote" },
  { id: "both", label: "Both" },
];

export function KindsStation() {
  const [placed, setPlaced] = useState<Record<string, Bin | null>>({});
  const [checked, setChecked] = useState(false);
  const allPlaced = traits.every((trait) => placed[trait.id]);
  const correctCount = traits.filter((trait) => placed[trait.id] === trait.answer).length;

  return (
    <div className="grid gap-5">
      <CellPlansFigure />
      <p className="max-w-2xl text-muted">
        Sort each feature. “Both” means the feature is part of the two cell plans, not that it looks
        identical.
      </p>
      <ul className="grid gap-3 md:grid-cols-2">
        {traits.map((trait) => {
          const value = placed[trait.id] ?? null;
          const ok = checked && value === trait.answer;
          const bad = checked && value !== trait.answer;
          return (
            <li
              key={trait.id}
              className={cn(
                "rounded-lg border bg-surface p-3",
                ok && "border-accent",
                bad && "border-miss",
                !checked && "border-line",
              )}
            >
              <p className="font-medium">{trait.label}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={trait.label}>
                {bins.map((bin) => (
                  <button
                    key={bin.id}
                    type="button"
                    role="radio"
                    aria-checked={value === bin.id}
                    onClick={() => {
                      setChecked(false);
                      setPlaced((prev) => ({ ...prev, [trait.id]: bin.id }));
                    }}
                    className={cn(
                      "press min-h-11 rounded-full border px-3 text-sm",
                      value === bin.id ? "border-ink bg-ink text-bg" : "border-line bg-bg text-ink",
                    )}
                  >
                    {bin.label}
                  </button>
                ))}
              </div>
              {checked ? <p className="mt-2 text-sm text-muted">{trait.why}</p> : null}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <Button tone="inverse" disabled={!allPlaced} onClick={() => setChecked(true)}>
          Check placements
        </Button>
        {checked ? (
          <p
            className={correctCount === traits.length ? "text-sm text-accent" : "text-sm text-miss"}
          >
            {correctCount} / {traits.length}
            {correctCount === traits.length
              ? " — the two plans are sorted."
              : " — adjust the ones that missed."}
          </p>
        ) : null}
      </div>
      <Note>
        Archaea are prokaryotes too, but their walls are not peptidoglycan and their membranes use
        different lipids. “Prokaryote” here means the shared plan: no nucleus, no membrane-bound
        organelles.
      </Note>
    </div>
  );
}
