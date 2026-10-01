import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CellPlate } from "@/components/cell-plate";
import { Chip, Note } from "@/components/ui";
import { getOrganelle, organelles } from "@/lib/course";

const path = ["ribosome", "rer", "golgi", "membrane"] as const;

const prompts = [
  "Tap where amino acids are joined into a chain.",
  "Tap where that protein is folded for export.",
  "Tap where it is sorted and packed.",
  "Tap the boundary it crosses to leave the cell.",
];

type Mode = "animal" | "plant";

export function OrganelleStation({ guided = true }: { guided?: boolean }) {
  const [mode, setMode] = useState<Mode>("animal");
  const [selected, setSelected] = useState<string | null>("nucleus");
  const [step, setStep] = useState(0);
  const [miss, setMiss] = useState(false);
  const organelle = selected ? getOrganelle(selected) : undefined;
  const visible = organelles.filter((item) => item.modes.includes(mode));
  const done = step >= path.length;

  function choose(id: string) {
    setSelected(id);
    if (!guided || done) return;
    if (id === path[step]) {
      setStep((value) => value + 1);
      setMiss(false);
    } else {
      setMiss(true);
    }
  }

  return (
    <div className="grid gap-5">
      <div className="max-w-full overflow-hidden rounded-xl bg-well p-3 text-well-fg sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <Chip onDark pressed={mode === "animal"} onClick={() => setMode("animal")}>
              Animal
            </Chip>
            <Chip onDark pressed={mode === "plant"} onClick={() => setMode("plant")}>
              Plant
            </Chip>
          </div>
          <p className="text-sm text-plate">{organelle ? organelle.name : "Select a structure"}</p>
        </div>
        <CellPlate mode={mode} selected={selected} onSelect={choose} />
        <div className="mt-3 flex flex-wrap gap-2">
          {visible.map((item) => (
            <Chip key={item.id} onDark pressed={selected === item.id} onClick={() => choose(item.id)}>
              {item.name}
            </Chip>
          ))}
        </div>
      </div>

      {organelle ? (
        <div className="max-w-2xl">
          <h3 className="font-display text-lg">{organelle.name}</h3>
          <p className="mt-2">{organelle.job}</p>
          <p className="mt-2 text-sm text-muted">{organelle.note}</p>
          {!guided ? (
            <Link
              to="/lesson/$id"
              params={{ id: organelle.lesson }}
              className="mt-3 inline-flex min-h-11 items-center text-sm text-accent"
            >
              Open the station for this structure
            </Link>
          ) : null}
        </div>
      ) : null}

      {guided ? (
        <div className="max-w-2xl rounded-lg border border-line bg-surface p-4">
          <p className="text-sm text-faint tabular-nums">Secretory path · {Math.min(step, path.length)} / {path.length}</p>
          <p className="mt-2">{done ? "Ribosome, rough ER, Golgi, then out across the plasma membrane." : prompts[step]}</p>
          {miss && !done ? (
            <p className="mt-2 text-sm text-miss">That structure is not the next stop. The note above says what it actually does.</p>
          ) : null}
          {done ? (
            <p className="mt-3 text-sm text-muted">
              Vesicles bud from the Golgi and fuse with the plasma membrane. That fusion is exocytosis.
            </p>
          ) : null}
        </div>
      ) : null}

      {guided ? (
        <Note>
          Switch to the plant plate for the wall, the chloroplast, and the central vacuole. Centrioles and a classic lysosome drop out — plant cells divide without centrioles and digest largely in the vacuole.
        </Note>
      ) : null}
    </div>
  );
}
