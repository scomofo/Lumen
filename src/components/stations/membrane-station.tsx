import { MembranePlate } from "@/components/membrane-plate";
import { TransportLab } from "@/components/stations/transport-lab";
import { useState } from "react";
import { Button, Chip, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

import { molecules, gates, type Gate } from "@/lib/membrane";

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
      <div className="specimen-panel p-4 sm:p-6">
        <MembranePlate cholesterol={cholesterol} channel={channel} sugar={sugar} />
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

      <TransportLab />

      <div className="grid gap-3 md:grid-cols-2">
        <p className="max-w-2xl text-muted md:col-span-2">
          Classify direct permeability through the lipids. A molecule that can cross directly may
          also use a protein. Glucose and ions need proteins for appreciable transport; starch is
          too large for these routes. Heads face water; tails form the barrier.
        </p>
        {molecules.map((molecule) => {
          const value = placed[molecule.id] ?? null;
          const ok = checked && value === molecule.answer;
          const bad = checked && value !== molecule.answer;
          return (
            <div
              key={molecule.id}
              className={cn(
                "rounded-lg border bg-surface p-3",
                ok && "border-accent",
                bad && "border-miss",
                !checked && "border-line",
              )}
            >
              <p className="font-medium">{molecule.name}</p>
              <p className="text-sm text-muted">{molecule.hint}</p>
              <div
                className="mt-2 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={molecule.name}
              >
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
                      value === gate.id
                        ? "border-ink bg-ink text-bg"
                        : "border-line bg-bg text-ink",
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
        The drawing is a fluid mosaic: lipids can drift sideways, and proteins float in that sheet
        unless they are anchored. Glycoproteins face the outside and help cells recognize one
        another.
      </Note>
    </div>
  );
}
