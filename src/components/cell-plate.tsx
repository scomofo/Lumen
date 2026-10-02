import { useId, type ReactNode } from "react";
import { getOrganelle } from "@/lib/course";
import {
  CellArtDefs,
  ChloroplastArt,
  ERArt,
  GolgiArt,
  MitochondrionArt,
  NucleusArt,
  NucleolusArt,
  RibosomeArt,
} from "@/components/cell-art";

type Props = { mode: "animal" | "plant"; selected: string | null; onSelect: (id: string) => void };
function Part({
  id,
  selected,
  onSelect,
  transform,
  children,
}: {
  id: string;
  selected: string | null;
  onSelect: (id: string) => void;
  transform?: string;
  children: ReactNode;
}) {
  const name = getOrganelle(id)?.name ?? id;
  return (
    <g
      className="cell-part"
      data-id={id}
      data-on={selected === id}
      transform={transform}
      role="button"
      tabIndex={0}
      aria-label={name}
      aria-pressed={selected === id}
      onClick={() => onSelect(id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(id);
        }
      }}
    >
      <title>{name}</title>
      {children}
    </g>
  );
}
export function CellPlate({ mode, selected, onSelect }: Props) {
  const id = useId();
  const plant = mode === "plant";
  const nucleus = plant ? [294, 268] : [352, 286];
  const animalBoundary =
    "M151 204C180 91 301 59 412 80C510 42 726 80 794 177C872 276 795 401 697 461C586 544 377 528 246 465C128 425 96 296 151 204Z";
  const plantBoundary =
    "M180 69H775Q854 69 854 147V452Q854 527 776 527H181Q105 527 105 451V148Q105 69 180 69Z";
  const boundary = plant ? plantBoundary : animalBoundary;
  const part = { selected, onSelect };
  return (
    <svg
      viewBox="0 0 960 610"
      className="cell-plate"
      role="group"
      aria-label={`Interactive ${mode} cell illustration; select structures by click or keyboard`}
    >
      <CellArtDefs id={id} />
      <defs>
        <clipPath id={`${id}-cell`}>
          <path d={boundary} />
        </clipPath>
      </defs>
      <ellipse cx="480" cy="535" rx="312" ry="22" fill="var(--color-well)" opacity=".45" />
      {plant ? (
        <Part id="wall" {...part}>
          <path d={plantBoundary} fill="none" stroke="var(--bio-green-edge)" strokeWidth="32" />
          <path d={plantBoundary} fill="none" stroke="var(--bio-green)" strokeWidth="23" />
          <path
            d={plantBoundary}
            fill="none"
            stroke="var(--bio-green-light)"
            strokeWidth="2"
            strokeDasharray="3 11"
          />
        </Part>
      ) : null}
      <path d={boundary} fill={`url(#${id}-fluid)`} stroke="var(--bio-boundary)" strokeWidth="3" />
      <path d={boundary} fill={`url(#${id}-grain)`} pointerEvents="none" />
      <g clipPath={`url(#${id}-cell)`}>
        <Part id="cytoskeleton" {...part}>
          <g fill="none" stroke="var(--bio-teal)" strokeWidth="2.5" opacity=".4">
            <path d="M145 269C289 175 552 423 807 360M168 433C321 344 622 142 819 221M218 122C335 222 638 192 774 467M138 331C312 454 516 403 838 276" />
          </g>
          <path d="M191 453Q253 413 341 474" fill="none" stroke="transparent" strokeWidth="18" />
        </Part>
        {plant ? (
          <Part id="vacuole" {...part}>
            <path
              d="M499 143C626 97 790 154 801 266C826 374 747 457 617 465C487 475 396 406 399 282C400 211 431 167 499 143Z"
              fill={`url(#${id}-water)`}
              stroke="var(--bio-water-edge)"
              strokeWidth="4"
            />
            <path d="M472 180C532 132 682 133 745 197" className="art-highlight" strokeWidth="5" />
            <text
              x="599"
              y="301"
              className="vacuole-label"
              textAnchor="middle"
              pointerEvents="none"
            >
              Central vacuole
            </text>
            <text x="599" y="323" className="vacuole-note" textAnchor="middle" pointerEvents="none">
              water &amp; dissolved solutes
            </text>
          </Part>
        ) : null}
        <Part
          id="ser"
          {...part}
          transform={
            plant ? "translate(285 139) scale(.85)" : "translate(505 167) rotate(-17) scale(.82)"
          }
        >
          <rect x="-97" y="-55" width="194" height="114" fill="transparent" />
          <ERArt id={id} />
        </Part>
        <Part
          id="rer"
          {...part}
          transform={
            plant
              ? "translate(291 390) rotate(-9) scale(.87)"
              : "translate(375 411) rotate(-12) scale(.94)"
          }
        >
          <rect x="-97" y="-45" width="194" height="100" fill="transparent" />
          <ERArt id={id} rough />
        </Part>
        <Part id="nucleus" {...part} transform={`translate(${nucleus[0]} ${nucleus[1]})`}>
          <NucleusArt id={id} nucleolus={false} />
        </Part>
        <Part id="nucleolus" {...part} transform={`translate(${nucleus[0]} ${nucleus[1]})`}>
          <NucleolusArt id={id} />
        </Part>
        <Part
          id="golgi"
          {...part}
          transform={plant ? "translate(480 476) scale(.72)" : "translate(634 297) rotate(12)"}
        >
          <rect x="-80" y="-57" width="166" height="113" fill="transparent" />
          <GolgiArt id={id} />
        </Part>
        <Part id="mitochondrion" {...part}>
          <g
            transform={
              plant
                ? "translate(714 116) rotate(12) scale(.77)"
                : "translate(227 190) rotate(-32) scale(.86)"
            }
          >
            <MitochondrionArt id={id} />
          </g>
          {!plant ? (
            <g transform="translate(657 419) rotate(-18) scale(.85)">
              <MitochondrionArt id={id} />
            </g>
          ) : null}
        </Part>
        <Part id="ribosome" {...part}>
          <circle cx={plant ? 431 : 625} cy={plant ? 119 : 162} r="37" fill="transparent" />
          {(plant
            ? [
                [414, 109],
                [443, 126],
                [453, 104],
                [414, 140],
              ]
            : [
                [604, 155],
                [638, 145],
                [622, 184],
                [660, 175],
                [584, 177],
              ]
          ).map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(.62)`}>
              <RibosomeArt id={id} />
            </g>
          ))}
        </Part>
        {plant ? (
          <Part id="chloroplast" {...part}>
            <g transform="translate(197 445) rotate(-24) scale(.81)">
              <ChloroplastArt id={id} />
            </g>
            <g transform="translate(719 481) rotate(10) scale(.88)">
              <ChloroplastArt id={id} />
            </g>
          </Part>
        ) : (
          <>
            <Part id="lysosome" {...part} transform="translate(235 376)">
              <circle
                r="30"
                fill={`url(#${id}-coral)`}
                stroke="var(--bio-coral-edge)"
                strokeWidth="2.5"
              />
              <path d="M-19-12Q-5-28 12-17" className="art-highlight" strokeWidth="3" />
              {[
                [-10, 1],
                [3, 12],
                [12, -4],
                [-9, -11],
              ].map(([x, y]) => (
                <circle key={x + y} cx={x} cy={y} r="4" fill="var(--bio-coral-edge)" opacity=".6" />
              ))}
            </Part>
            <Part id="centriole" {...part} transform="translate(507 350) rotate(-22)">
              <rect
                x="-36"
                y="-15"
                width="47"
                height="23"
                rx="6"
                fill={`url(#${id}-blue)`}
                stroke="var(--bio-blue-edge)"
                strokeWidth="2"
              />
              <rect
                x="13"
                y="-25"
                width="21"
                height="49"
                rx="6"
                fill={`url(#${id}-blue)`}
                stroke="var(--bio-blue-edge)"
                strokeWidth="2"
              />
              <path
                d="M-30-8H5M-30 0H5M19-19V18M27-19V18"
                stroke="var(--bio-blue-light)"
                strokeWidth="2"
              />
            </Part>
          </>
        )}
      </g>
      <Part id="membrane" {...part}>
        <path d={boundary} fill="none" stroke="transparent" strokeWidth="19" />
        <path d={boundary} fill="none" stroke="var(--bio-boundary)" strokeWidth="5" />
        <path d={boundary} fill="none" stroke="var(--bio-fluid-light)" strokeWidth="1.5" />
      </Part>
      <g className="plate-key" aria-hidden="true">
        <text x="26" y="35">
          {plant ? "02 / PLANT CELL" : "01 / ANIMAL CELL"}
        </text>
        <path d="M26 48H126M26 48V65M934 48H834M934 48V65M26 565V547M26 565H126M934 565V547M934 565H834" />
        <text x="934" y="35" textAnchor="end">
          ILLUSTRATED CUTAWAY
        </text>
        <text x="26" y="594">
          COLOR IDENTIFIES STRUCTURE · NOT TO SCALE
        </text>
      </g>
    </svg>
  );
}
