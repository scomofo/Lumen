import { useId, useState } from "react";
import { Button, Chip, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

import { molecules, gates, type Gate } from "@/lib/membrane";

export function MembraneStation() {
  const id = useId();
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
        <svg
          viewBox="0 0 360 210"
          className="membrane-plate h-auto w-full"
          role="img"
          aria-label="Phospholipid bilayer with heads facing the outside and cytosol and tails facing inward; optional cholesterol, channel protein, and glycoprotein"
        >
          <defs>
            <radialGradient id={`${id}-head`} cx="30%" cy="25%">
              <stop stopColor="var(--color-accent-fg)" />
              <stop offset="1" stopColor="var(--color-plate)" />
            </radialGradient>
          </defs>
          <rect
            x="12"
            y="68"
            width="336"
            height="74"
            rx="8"
            fill="var(--color-plate)"
            opacity="0.05"
          />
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
                <path
                  className="lipid-tail"
                  d={`M${x - 3} 61L${x - 8} 72L${x - 4} 83L${x - 9} 96 M${x + 3} 61L${x + 7} 73L${x + 4} 86L${x + 8} 97`}
                />
                <circle cx={x} cy="52" r="10" stroke="none" fill={`url(#${id}-head)`} />
                <path
                  className="lipid-tail"
                  d={`M${x - 3} 149L${x - 8} 138L${x - 4} 127L${x - 9} 114 M${x + 3} 149L${x + 7} 137L${x + 4} 124L${x + 8} 113`}
                />
                <circle cx={x} cy="158" r="10" stroke="none" fill={`url(#${id}-head)`} />
              </g>
            );
          })}
          {cholesterol
            ? [78, 158, 238].map((x) => (
                <ellipse
                  key={x}
                  className="specimen-detail"
                  cx={x}
                  cy="104"
                  rx="5"
                  ry="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              ))
            : null}
          {channel ? (
            <g className="specimen-detail">
              <rect
                x="168"
                y="40"
                width="28"
                height="128"
                rx="8"
                fill="var(--color-well)"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <rect
                x="178"
                y="58"
                width="8"
                height="92"
                rx="4"
                fill="currentColor"
                opacity="0.35"
              />
              <path
                d="M172 48V158 M192 48V158"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.35"
              />
            </g>
          ) : null}
          {sugar ? (
            <g className="specimen-detail" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="242" y="46" width="16" height="30" rx="7" fill="var(--color-well)" />
              <path d="M246 52V69 M254 52V69" opacity="0.45" />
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
        <p className="max-w-2xl text-muted">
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
