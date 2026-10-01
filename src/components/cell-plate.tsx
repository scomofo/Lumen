import type { ReactNode } from "react";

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
      {children}
    </g>
  );
}

export function CellPlate({ mode, selected, onSelect }: Props) {
  const plant = mode === "plant";

  return (
    <svg viewBox="0 0 760 520" className="cell-plate h-auto w-full" role="img" aria-label="Cell diagram">
      {plant ? (
        <>
          <rect className="cytosol" x="78" y="58" width="604" height="404" rx="28" />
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
            <rect className="line" x="62" y="42" width="636" height="436" rx="36" pointerEvents="none" />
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
            <rect className="line" x="78" y="58" width="604" height="404" rx="28" pointerEvents="none" />
          </Part>
        </>
      ) : (
        <>
          <ellipse className="cytosol" cx="380" cy="260" rx="292" ry="196" />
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
          </Part>
        </>
      )}

      <Part id="cytoskeleton" selected={selected} onSelect={onSelect}>
        <rect x="400" y="400" width="230" height="50" fill="transparent" />
        <path className="line" d="M410 418 C 490 398, 540 446, 640 420" />
        <path className="line" d="M418 432 C 500 414, 548 458, 632 434" />
        <path className="line" d="M426 446 C 508 430, 556 470, 620 448" />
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
          <path className="line" d="M-46 -28 C -8 -42, 22 -36, 50 -20" />
          <path className="line" d="M-42 -12 C -6 -24, 24 -18, 46 -4" />
          <path className="line" d="M-38 4 C -4 -6, 26 0, 42 12" />
          <path className="line" d="M-34 18 C -2 10, 24 16, 38 26" />
        </g>
      </Part>

      <Part id="mitochondrion" selected={selected} onSelect={onSelect}>
        <g transform="translate(575 168) rotate(-16)">
          <ellipse className="ghost" cx="0" cy="0" rx="48" ry="18" />
          <path className="line" d="M-22 0 H-8 M-2 -8 Q 8 0 -2 8 M14 -7 Q 24 0 14 7" />
        </g>
        {plant ? null : (
          <g transform="translate(548 360) rotate(24)">
            <ellipse className="ghost" cx="0" cy="0" rx="42" ry="16" />
            <path className="line" d="M-18 0 H-6 M2 -7 Q 12 0 2 7 M16 0 H24" />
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
            <rect className="ghost" x="176" y="146" width="34" height="11" rx="3" transform="rotate(-28 193 151)" />
            <rect className="ghost" x="190" y="132" width="11" height="34" rx="3" />
          </Part>
        </>
      )}
    </svg>
  );
}
