import { useId, type ReactNode } from "react";
import { getOrganelle } from "@/lib/course";

type Mode = "animal" | "plant";

type Props = {
  mode: Mode;
  selected: string | null;
  onSelect: (id: string) => void;
};

function Part({
  id,
  selected,
  onSelect,
  children,
}: {
  id: string;
  selected: string | null;
  onSelect: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <g data-id={id} data-on={selected === id ? "true" : "false"} onClick={() => onSelect(id)}>
      <title>{getOrganelle(id)?.name ?? id}</title>
      {children}
    </g>
  );
}

export function CellPlate({ mode, selected, onSelect }: Props) {
  const id = useId();
  const plant = mode === "plant";

  return (
    <svg
      viewBox="0 0 760 520"
      className="cell-plate h-auto w-full"
      role="img"
      aria-label={`${plant ? "Plant" : "Animal"} cell schematic; choose a structure using the buttons below`}
    >
      <defs>
        <radialGradient id={`${id}-cytosol`} cx="35%" cy="32%" r="75%">
          <stop stopColor="var(--color-plate)" stopOpacity="0.22" />
          <stop offset="1" stopColor="var(--color-plate)" stopOpacity="0.04" />
        </radialGradient>
        <pattern id={`${id}-field`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.7" fill="var(--color-plate)" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="760" height="520" fill={`url(#${id}-field)`} pointerEvents="none" />
      {plant ? (
        <>
          <rect fill={`url(#${id}-cytosol)`} x="78" y="58" width="604" height="404" rx="28" />
          <Part id="wall" selected={selected} onSelect={onSelect}>
            <rect
              x="62"
              y="42"
              width="636"
              height="436"
              rx="36"
              fill="none"
              stroke="transparent"
              strokeWidth="22"
              pointerEvents="stroke"
            />
            <rect
              className="line"
              x="62"
              y="42"
              width="636"
              height="436"
              rx="36"
              pointerEvents="none"
            />
            <rect
              className="wall-band"
              x="69"
              y="49"
              width="622"
              height="422"
              rx="32"
              pointerEvents="none"
            />
          </Part>
          <Part id="membrane" selected={selected} onSelect={onSelect}>
            <rect
              x="78"
              y="58"
              width="604"
              height="404"
              rx="28"
              fill="none"
              stroke="transparent"
              strokeWidth="18"
              pointerEvents="stroke"
            />
            <rect
              className="line"
              x="78"
              y="58"
              width="604"
              height="404"
              rx="28"
              pointerEvents="none"
            />
          </Part>
        </>
      ) : (
        <>
          <ellipse fill={`url(#${id}-cytosol)`} cx="380" cy="260" rx="292" ry="196" />
          <Part id="membrane" selected={selected} onSelect={onSelect}>
            <ellipse
              cx="380"
              cy="260"
              rx="292"
              ry="196"
              fill="none"
              stroke="transparent"
              strokeWidth="22"
              pointerEvents="stroke"
            />
            <ellipse className="line" cx="380" cy="260" rx="292" ry="196" pointerEvents="none" />
            <ellipse
              className="membrane-inner"
              cx="380"
              cy="260"
              rx="286"
              ry="190"
              pointerEvents="none"
            />
          </Part>
        </>
      )}

      <Part id="cytoskeleton" selected={selected} onSelect={onSelect}>
        <rect x="370" y="392" width="160" height="46" fill="transparent" />
        <path className="line" d="M370 400 C430 376, 466 432, 550 402" />
        <path className="line" d="M376 414 C436 392, 470 440, 534 416" />
        <path className="line" d="M382 428 C440 410, 474 450, 516 432" />
      </Part>

      {plant ? (
        <Part id="vacuole" selected={selected} onSelect={onSelect}>
          <ellipse className="ghost" cx="545" cy="330" rx="108" ry="70" />
        </Part>
      ) : null}

      <Part id="ser" selected={selected} onSelect={onSelect}>
        <rect x="130" y="118" width="180" height="70" fill="transparent" />
        <path className="line" d="M140 140 C 190 112, 230 162, 290 136" />
        <path className="line" d="M148 160 C 198 136, 238 180, 298 156" />
      </Part>

      <Part id="nucleus" selected={selected} onSelect={onSelect}>
        <circle className="ghost" cx="268" cy="252" r="78" />
        <circle className="line" cx="268" cy="252" r="70" />
        <g className="chromatin" pointerEvents="none">
          <path d="M224 232 C212 216, 240 204, 252 223 S258 255, 238 262 S215 287, 242 299" />
          <path d="M306 274 C328 263, 310 299, 279 299 S257 279, 274 275" />
          <path d="M261 195 C279 203, 277 220, 258 223" />
        </g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            d="M264 176H272"
            transform={`rotate(${angle} 268 252)`}
            className="nuclear-pore"
            pointerEvents="none"
          />
        ))}
      </Part>

      <Part id="nucleolus" selected={selected} onSelect={onSelect}>
        <circle className="dot" cx="292" cy="238" r="18" opacity="0.85" />
      </Part>

      <Part id="rer" selected={selected} onSelect={onSelect}>
        <rect x="150" y="300" width="200" height="80" fill="transparent" />
        <path className="line" d="M160 328 C 210 300, 250 356, 330 328" />
        <path className="line" d="M154 350 C 214 324, 258 378, 338 348" />
        {[
          [176, 322],
          [214, 312],
          [258, 334],
          [300, 322],
          [188, 356],
          [236, 362],
          [286, 356],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} className="dot" cx={x} cy={y} r="3.2" />
        ))}
      </Part>

      <Part id="ribosome" selected={selected} onSelect={onSelect}>
        <circle cx="430" cy="168" r="28" fill="transparent" />
        {[
          [418, 158],
          [436, 154],
          [448, 168],
          [426, 174],
          [442, 182],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} className="dot" cx={x} cy={y} r="4.2" />
        ))}
      </Part>

      <Part id="golgi" selected={selected} onSelect={onSelect}>
        <rect x="430" y="196" width="120" height="100" fill="transparent" />
        <g transform="translate(488 246)">
          <path className="cisterna" d="M-46 -28 C -8 -42, 22 -36, 50 -20" />
          <path className="cisterna" d="M-42 -12 C -6 -24, 24 -18, 46 -4" />
          <path className="cisterna" d="M-38 4 C -4 -6, 26 0, 42 12" />
          <path className="cisterna" d="M-34 18 C -2 10, 24 16, 38 26" />
          <circle className="ghost" cx="60" cy="4" r="5" />
          <circle className="ghost" cx="50" cy="30" r="4" />
        </g>
      </Part>

      <Part id="mitochondrion" selected={selected} onSelect={onSelect}>
        <g transform="translate(575 168) rotate(-16)">
          <ellipse className="ghost" cx="0" cy="0" rx="48" ry="18" />
          <ellipse className="membrane-inner" rx="43" ry="13" />
          <path
            className="crista"
            d="M-32 -8 L-24 6 L-16 -7 L-8 8 L0 -8 L8 7 L16 -7 L24 6 L31 -7"
          />
        </g>
        {plant ? null : (
          <g transform="translate(548 360) rotate(24)">
            <ellipse className="ghost" cx="0" cy="0" rx="42" ry="16" />
            <ellipse className="membrane-inner" rx="37" ry="11" />
            <path className="crista" d="M-26 -6 L-18 6 L-10 -6 L-2 7 L6 -7 L14 6 L22 -5" />
          </g>
        )}
      </Part>

      {plant ? (
        <Part id="chloroplast" selected={selected} onSelect={onSelect}>
          <g transform="translate(176 400)">
            <ellipse className="ghost" cx="0" cy="0" rx="58" ry="26" />
            <path className="line" d="M-34 -8 H-8 M-34 0 H-8 M-34 8 H-8" />
            <path className="line" d="M10 -8 H36 M10 0 H36 M10 8 H36" />
          </g>
        </Part>
      ) : (
        <>
          <Part id="lysosome" selected={selected} onSelect={onSelect}>
            <circle className="ghost" cx="168" cy="400" r="20" />
            <circle className="dot" cx="162" cy="396" r="2.4" />
            <circle className="dot" cx="174" cy="404" r="2.2" />
          </Part>
          <Part id="centriole" selected={selected} onSelect={onSelect}>
            <circle cx="196" cy="150" r="26" fill="transparent" />
            <rect
              className="ghost"
              x="176"
              y="146"
              width="34"
              height="11"
              rx="3"
              transform="rotate(-28 193 151)"
            />
            <rect className="ghost" x="190" y="132" width="11" height="34" rx="3" />
          </Part>
        </>
      )}
    </svg>
  );
}
