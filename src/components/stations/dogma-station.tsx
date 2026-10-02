import { InformationFigure } from "@/components/lesson-figures";
import { useState } from "react";
import { Button, Note } from "@/components/ui";
import { cn } from "@/lib/cn";

const template = ["T", "A", "C", "C", "G", "A", "A", "A", "G", "A", "T", "T"];
const mrna = ["A", "U", "G", "G", "C", "U", "U", "U", "C", "U", "A", "A"];
const bases = ["A", "U", "G", "C"] as const;

const peptides = [
  { id: "right", label: "Met — Ala — Phe" },
  { id: "gly", label: "Met — Gly — Phe" },
  { id: "ile", label: "Ile — Ala — Leu" },
  { id: "ser", label: "Met — Ala — Ser" },
];

const codonRows = [
  ["AUG", "Methionine, start"],
  ["GCU", "Alanine"],
  ["UUC", "Phenylalanine"],
  ["UAA", "Stop"],
  ["UUU", "Phenylalanine"],
  ["GCA", "Alanine"],
  ["AUA", "Isoleucine"],
];

export function DogmaStation() {
  const [built, setBuilt] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [peptide, setPeptide] = useState<string | null>(null);
  const [peptideChecked, setPeptideChecked] = useState(false);

  const transcriptOk =
    checked && built.length === mrna.length && built.every((base, index) => base === mrna[index]);
  const transcriptBad = checked && !transcriptOk;

  function add(base: string) {
    if (built.length >= mrna.length) return;
    setChecked(false);
    setBuilt((prev) => [...prev, base]);
  }

  return (
    <div className="grid gap-6">
      <InformationFigure />
      <p className="max-w-2xl text-muted">
        The template strand is already written 3′ to 5′. Build the mRNA 5′ to 3′, left to right.
        Pair A with U, T with A, C with G, and G with C.
      </p>
      <div className="rounded-lg border border-line bg-surface p-4">
        <p className="text-sm text-faint">Template DNA · 3′ to 5′</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {chunk(template).map((codon, codonIndex) => (
            <div key={codonIndex} className="flex gap-1">
              {codon.map((base, baseIndex) => (
                <span
                  key={baseIndex}
                  data-base={base}
                  className="base-tile inline-flex h-10 w-8 items-center justify-center rounded-sm border bg-subtle font-medium tabular-nums"
                >
                  {base}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-faint">mRNA · 5′ to 3′</p>
        <div className="mt-2 flex flex-wrap gap-3" aria-live="polite">
          {chunk(pad(built)).map((codon, codonIndex) => (
            <div key={codonIndex} className="flex gap-1">
              {codon.map((base, baseIndex) => {
                const index = codonIndex * 3 + baseIndex;
                const wrong = transcriptBad && base !== "" && base !== mrna[index];
                return (
                  <span
                    key={baseIndex}
                    data-base={base}
                    className={cn(
                      "base-tile inline-flex h-10 w-8 items-center justify-center rounded-sm border font-medium tabular-nums",
                      base === "" ? "border-line text-faint" : "border-ink",
                      wrong && "border-miss text-miss",
                      transcriptOk && "border-accent text-accent",
                    )}
                  >
                    {base || "·"}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {bases.map((base) => (
          <button
            key={base}
            type="button"
            onClick={() => add(base)}
            data-base={base}
            className="base-tile press h-11 w-11 rounded-sm border bg-ink text-bg font-medium"
          >
            {base}
          </button>
        ))}
        <Button
          tone="quiet"
          onClick={() => {
            setBuilt((prev) => prev.slice(0, -1));
            setChecked(false);
          }}
        >
          Delete
        </Button>
        <Button
          tone="inverse"
          disabled={built.length !== mrna.length}
          onClick={() => setChecked(true)}
        >
          Check transcript
        </Button>
      </div>
      {transcriptBad ? (
        <p className="text-sm text-miss">
          A base is off. Read the template left to right and use U wherever DNA had A.
        </p>
      ) : null}
      {transcriptOk ? (
        <div className="grid gap-4 border-t border-line pt-6">
          <h3 className="font-display text-lg">Translate it</h3>
          <p className="max-w-2xl text-muted">
            The message is AUG GCU UUC UAA. Use the table. Do not include the stop in the chain.
          </p>
          <table className="max-w-md text-sm">
            <tbody>
              {codonRows.map(([codon, name]) => (
                <tr key={codon} className="border-b border-line">
                  <th className="py-2 pr-6 text-left font-medium tabular-nums">{codon}</th>
                  <td className="py-2 text-muted">{name}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="grid gap-2" role="radiogroup" aria-label="Polypeptide">
            {peptides.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={peptide === option.id}
                onClick={() => {
                  setPeptide(option.id);
                  setPeptideChecked(false);
                }}
                className={cn(
                  "press min-h-11 rounded-md border px-4 text-left text-sm",
                  peptide === option.id ? "border-ink bg-surface" : "border-line bg-surface",
                  peptideChecked && option.id === "right" && "border-accent",
                  peptideChecked && peptide === option.id && option.id !== "right" && "border-miss",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <Button tone="inverse" disabled={!peptide} onClick={() => setPeptideChecked(true)}>
            Check protein
          </Button>
          {peptideChecked ? (
            <p className={peptide === "right" ? "text-sm text-accent" : "text-sm text-miss"}>
              {peptide === "right"
                ? "AUG methionine, GCU alanine, UUC phenylalanine. UAA stops and is not an amino acid."
                : "Match each codon in the table. UAA ends the chain and is not added."}
            </p>
          ) : null}
        </div>
      ) : null}
      <Note>
        This station models a eukaryotic nuclear gene and shows only its coding stretch. Most mature
        eukaryotic mRNAs have a 5′ cap and a poly-A tail; introns, when present, are spliced out.
        These processing features are not universal to every RNA message. A codon is a group of
        three mRNA bases read by the ribosome.
      </Note>
    </div>
  );
}

function chunk(bases: string[]) {
  const groups: string[][] = [];
  for (let index = 0; index < bases.length; index += 3) groups.push(bases.slice(index, index + 3));
  return groups;
}

function pad(bases: string[]) {
  return Array.from({ length: 12 }, (_, index) => bases[index] ?? "");
}
