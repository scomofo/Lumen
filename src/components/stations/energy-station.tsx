import { EnergyFigure } from "@/components/lesson-figures";
import { useState } from "react";
import { SequenceTask, type SequenceItem } from "@/components/sequence-task";
import { Button, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

const items: SequenceItem[] = [
  {
    id: "tca",
    title: "Citric acid cycle",
    detail:
      "Acetyl-CoA is oxidized. The main harvest is NADH and FADH₂, plus CO₂, and 2 ATP equivalents per glucose (two cycle turns).",
  },
  {
    id: "gly",
    title: "Glycolysis",
    detail:
      "Glucose splits into two pyruvate. Net 2 ATP and 2 NADH per glucose. No oxygen required.",
  },
  {
    id: "ox",
    title: "Oxidative phosphorylation",
    detail:
      "Electrons drive the chain. Oxygen is the final acceptor. About 26–28 ATP per glucose in this eukaryotic model.",
  },
  {
    id: "pyr",
    title: "Pyruvate oxidation",
    detail: "Each pyruvate becomes acetyl-CoA. NADH is made and CO₂ is released. No ATP.",
  },
];

const answer = ["gly", "pyr", "tca", "ox"];

type Where = "cytosol" | "matrix" | "inner";

const locations: { id: string; title: string; where: Where }[] = [
  { id: "gly", title: "Glycolysis", where: "cytosol" },
  { id: "pyr", title: "Pyruvate oxidation", where: "matrix" },
  { id: "tca", title: "Citric acid cycle", where: "matrix" },
  { id: "ox", title: "Oxidative phosphorylation", where: "inner" },
];

const wheres: { id: Where; label: string }[] = [
  { id: "cytosol", label: "Cytosol" },
  { id: "matrix", label: "Mitochondrial matrix" },
  { id: "inner", label: "Inner membrane" },
];

export function EnergyStation() {
  const [ordered, setOrdered] = useState(false);
  const [picked, setPicked] = useState<Record<string, Where | null>>({});
  const [checked, setChecked] = useState(false);
  const ready = locations.every((stage) => picked[stage.id]);
  const right = locations.every((stage) => picked[stage.id] === stage.where);

  return (
    <div className="grid gap-8">
      <EnergyFigure />
      <SequenceTask
        prompt="Put respiration in order. The pool is scrambled. Select a stage, then tap the step that should hold it."
        items={items}
        answer={answer}
        onCorrect={() => setOrdered(true)}
      />
      {ordered ? (
        <div className="grid gap-4 border-t border-line pt-6">
          <h3 className="font-display text-lg">Where does each stage run?</h3>
          {locations.map((stage) => (
            <div key={stage.id}>
              <p className="font-medium">{stage.title}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={stage.title}>
                {wheres.map((place) => {
                  const on = picked[stage.id] === place.id;
                  const show = checked && on;
                  const ok = show && place.id === stage.where;
                  const bad = show && place.id !== stage.where;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => {
                        setChecked(false);
                        setPicked((prev) => ({ ...prev, [stage.id]: place.id }));
                      }}
                      className={cn(
                        "press min-h-11 rounded-full border px-3 text-sm",
                        on && !checked && "border-ink bg-ink text-bg",
                        !on && "border-line bg-surface text-ink",
                        ok && "border-accent bg-accent text-accent-fg",
                        bad && "border-miss bg-surface text-miss",
                      )}
                    >
                      {place.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <Button tone="inverse" disabled={!ready} onClick={() => setChecked(true)}>
            Check places
          </Button>
          {checked && right ? (
            <div className="grid gap-3">
              <p className="text-sm text-accent">Places match the path.</p>
              <div className="flex h-3 w-full gap-px" aria-hidden>
                {Array.from({ length: 32 }, (_, index) => (
                  <span key={index} className={index < 4 ? "flex-1 bg-ink" : "flex-1 bg-accent"} />
                ))}
              </div>
              <p className="max-w-2xl text-sm text-muted">
                Four dark marks are the ATP from glycolysis and the citric acid cycle. The rest is
                oxidative phosphorylation — about 28 more. Shuttle costs often bring a real cell
                nearer 30 than 32.
              </p>
            </div>
          ) : null}
          {checked && !right ? (
            <p className="text-sm text-miss">One or more rooms are wrong.</p>
          ) : null}
        </div>
      ) : null}
      <Note>
        Without oxygen the chain stops, because electrons have nowhere to go. The cell can ferment:
        pyruvate is converted so NADH becomes NAD⁺ again, and glycolysis continues at a net of 2
        ATP.
      </Note>
    </div>
  );
}
