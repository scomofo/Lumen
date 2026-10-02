import { ScalePortrait } from "@/components/lesson-figures";
import { useState } from "react";
import { scales, shorterThanYou } from "@/lib/course";

const minLog = Math.log10(scales[scales.length - 1].meters);
const maxLog = Math.log10(scales[0].meters);

export function ScaleStation() {
  const [index, setIndex] = useState(3);
  const current = scales[index];
  const pos = ((Math.log10(current.meters) - minLog) / (maxLog - minLog)) * 100;

  return (
    <div className="grid gap-6">
      <div className="rounded-lg bg-well px-5 py-6 text-well-fg sm:px-8">
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <p className="text-sm text-plate">{current.label}</p>
            <p className="mt-2 font-display text-2xl tabular-nums">{current.size}</p>
            <p className="mt-3 max-w-xl text-well-fg">{shorterThanYou(current.meters)}</p>
            <p className="mt-2 max-w-xl text-sm text-plate">{current.note}</p>
          </div>
          <div className="rounded-lg bg-surface">
            <ScalePortrait kind={current.id} />
            <p className="px-3 pb-3 text-center text-xs text-muted">
              Illustrations independently enlarged
            </p>
          </div>
        </div>
        <div className="relative mt-8 h-2 rounded-full bg-plate/25">
          {[-8, -7, -6, -5, -4, -3, -2, -1, 0].map((power) => (
            <span
              key={power}
              className="absolute top-1/2 h-4 w-px bg-plate/50"
              style={{
                left: `${((power - minLog) / (maxLog - minLog)) * 100}%`,
                transform: "translateY(-50%)",
              }}
            />
          ))}
          <div
            className="absolute top-1/2 h-4 w-4 rounded-full bg-accent-fg"
            style={{ left: `${pos}%`, transform: "translate(-50%, -50%)" }}
          />
        </div>
        <div className="mt-2 flex justify-between gap-3 text-xs text-plate">
          <span>2 nm</span>
          <span className="hidden sm:inline">Each mark is a factor of ten</span>
          <span>1.7 m</span>
        </div>
      </div>
      <label className="grid gap-2 text-sm text-muted">
        Drag the ruler
        <input
          className="range"
          type="range"
          min={0}
          max={scales.length - 1}
          step={1}
          value={scales.length - 1 - index}
          onChange={(event) => setIndex(scales.length - 1 - Number(event.target.value))}
          aria-valuetext={`${current.label}, ${current.size}`}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        {scales.map((scale, scaleIndex) => (
          <button
            key={scale.id}
            type="button"
            aria-pressed={scaleIndex === index}
            onClick={() => setIndex(scaleIndex)}
            className={
              scaleIndex === index
                ? "press min-h-11 rounded-full bg-ink px-3 text-sm text-bg"
                : "press min-h-11 rounded-full border border-line bg-surface px-3 text-sm text-ink"
            }
          >
            {scale.label}
          </button>
        ))}
      </div>
    </div>
  );
}
