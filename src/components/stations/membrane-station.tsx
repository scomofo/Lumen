import { useState } from "react";
import { Button, Chip, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

type Gate = "free" | "protein" | "blocked";

const molecules: { id: string; name: string; hint: string; answer: Gate; why: string }[] = [
  {
    id: "o2",
    name: "Oxygen",
    hint: "Small, nonpolar",
    answer: "free",
    why: "Oxygen dissolves in the lipid tails and crosses without a protein.",
  },
  {
    id: "water",
    name: "Water",
    hint: "Small, polar",
    answer: "protein",
    why: "A little water leaks through the bilayer. Most of it moves through aquaporins.",
  },
  {
    id: "glucose",
    name: "Glucose",
    hint: "Larger, polar",
    answer: "protein",
    why: "Glucose needs a carrier, such as a GLUT transporter.",
  },
  {
    id: "sodium",
    name: "Sodium ion",
    hint: "Charged",
    answer: "protein",
    why: "Charge keeps ions out of the hydrophobic core. They use channels or pumps.",
  },
  {
    id: "estrogen",
    name: "Estrogen",
    hint: "Steroid hormone",
    answer: "free",
    why: "Steroids are lipids. They cross the bilayer, and their receptors are usually inside the cell.",
  },
  {
    id: "starch",
    name: "Starch",
    hint: "A polymer",
    answer: "blocked",
    why: "Far too large. It is digested to sugars first; those sugars then use transporters.",
  },
];

const gates: { id: Gate; label: string }[] = [
  { id: "free", label: "Crosses the bilayer" },
  { id: "protein", label: "Needs a protein" },
  { id: "blocked", label: "Does not cross" },
];

export function MembraneStation() {
  const [cholesterol, setCholesterol] = useState(true);
  const [channel, setChannel] = useState(true);
  const [sugar, setSugar] = useState(true);
  const [placed, setPlaced] = useState<Record<string, Gate | null>>({});
  const [checked, setChecked] = useState(false);
  const ready = molecules.every((molecule) => placed[molecule.id]);
  const score = molecules.filter((molecule) => placed[molecule.id] === molecule.answer).length;

  return (
    <div className="grid gap-8">
      <div className="rounded-lg bg-well p-4 text-well-fg sm:p-6">
        <svg viewBox="0 0 360 210" className="h-auto w-full" aria-hidden>
          <text x="12" y="22" fill="currentColor" fontSize="12">
            Outside
          </text>
          <text x="12" y="200" fill="currentColor" fontSize="12">
            Cytosol
          </text>
          {Array.from({ length: 8 }, (_, i) => {
            const x = 36 + i * 40;
            return (
              <g key={i} fill="currentColor" stroke="currentColor">
                <line x1={x} y1="62" x2={x - 7} y2="96" strokeWidth="1.4" />
                <line x1={x} y1="62" x2={x + 7} y2="96" strokeWidth="1.4" />
                <circle cx={x} cy="52" r="10" stroke="none" />
                <line x1={x} y1="148" x2={x - 7} y2="114" strokeWidth="1.4" />
                <line x1={x} y1="148" x2={x + 7} y2="114" strokeWidth="1.4" />
                <circle cx={x} cy="158" r="10" stroke="none" />
              </g>
            );
          })}
          {cholesterol
            ? [78, 158, 238].map((x) => (
                <ellipse key={x} cx={x} cy="104" rx="5" ry="12" fill="none" stroke="currentColor" strokeWidth="1.4" />
              ))
            : null}
          {channel ? (
            <g>
              <rect x="168" y="40" width="28" height="128" rx="8" fill="var(--color-well)" stroke="currentColor" strokeWidth="1.6" />
              <rect x="178" y="58" width="8" height="92" rx="4" fill="currentColor" opacity="0.35" />
            </g>
          ) : null}
          {sugar ? (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M250 52 V36" />
              <circle cx="250" cy="30" r="5" fill="currentColor" />
              <path d="M250 30 L262 18" />
              <circle cx="266" cy="15" r="4" fill="currentColor" />
              <path d="M250 30 L238 16" />
              <circle cx="234" cy="13" r="4" fill="currentColor" />
            </g>
          ) : null}
        </svg>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip onDark pressed={cholesterol} onClick={() => setCholesterol((value) => !value)}>
            Cholesterol
          </Chip>
          <Chip onDark pressed={channel} onClick={() => setChannel((value) => !value)}>
            Channel protein
          </Chip>
          <Chip onDark pressed={sugar} onClick={() => setSugar((value) => !value)}>
            Glycoprotein
          </Chip>
        </div>
      </div>

      <div className="grid gap-3">
        <p className="max-w-2xl text-muted">Where does each molecule go? Heads face the water. The tails are the barrier.</p>
        {molecules.map((molecule) => {
          const value = placed[molecule.id] ?? null;
          const ok = checked && value === molecule.answer;
          const bad = checked && value !== molecule.answer;
          return (
            <div key={molecule.id} className={cn("rounded-lg border bg-surface p-3", ok && "border-accent", bad && "border-miss", !checked && "border-line")}>
              <p className="font-medium">{molecule.name}</p>
              <p className="text-sm text-muted">{molecule.hint}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={molecule.name}>
                {gates.map((gate) => (
                  <button
                    key={gate.id}
                    type="button"
                    role="radio"
                    aria-checked={value === gate.id}
                    onClick={() => {
                      setChecked(false);
                      setPlaced((prev) => ({ ...prev, [molecule.id]: gate.id }));
                    }}
                    className={cn(
                      "press min-h-11 rounded-full border px-3 text-sm",
                      value === gate.id ? "border-ink bg-ink text-bg" : "border-line bg-bg text-ink",
                    )}
                  >
                    {gate.label}
                  </button>
                ))}
              </div>
              {checked ? <p className="mt-2 text-sm text-muted">{molecule.why}</p> : null}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button tone="inverse" disabled={!ready} onClick={() => setChecked(true)}>
          Check traffic
        </Button>
        {checked ? (
          <p className={score === molecules.length ? "text-sm text-accent" : "text-sm text-miss"}>
            {score} / {molecules.length}
          </p>
        ) : null}
      </div>
      <Note>
        The drawing is a fluid mosaic: lipids can drift sideways, and proteins float in that sheet unless they are anchored. Glycoproteins face the outside and help cells recognize one another.
      </Note>
    </div>
  );
}
