import { useId } from "react";
import {
  BacteriumArt,
  CellArtDefs,
  ERArt,
  GolgiArt,
  MitochondrionArt,
  NucleusArt,
  RibosomeArt,
} from "@/components/cell-art";
import { roundCoordinate } from "@/lib/diagram";

export function CellPlansFigure() {
  const id = useId();
  return (
    <figure className="figure-panel">
      <svg
        viewBox="0 0 820 300"
        role="img"
        aria-label="Bacterial cell with unenclosed DNA and ribosomes, beside a eukaryotic cell with a nucleus and membrane-bound organelles"
        className="science-figure"
      >
        <CellArtDefs id={id} />
        <path d="M410 25V270" className="figure-leader" opacity=".3" />
        <text x="28" y="33" className="figure-label">
          Prokaryotic plan
        </text>
        <text x="442" y="33" className="figure-label">
          Eukaryotic plan
        </text>
        <g transform="translate(174 152) scale(.74)">
          <BacteriumArt id={id} />
        </g>
        <ellipse
          cx="625"
          cy="150"
          rx="146"
          ry="89"
          fill={`url(#${id}-fluid)`}
          stroke="var(--bio-boundary)"
          strokeWidth="3"
        />
        <g transform="translate(587 150) scale(.56)">
          <NucleusArt id={id} />
        </g>
        <g transform="translate(672 96) rotate(17) scale(.54)">
          <MitochondrionArt id={id} />
        </g>
        <g transform="translate(638 209) scale(.55)">
          <ERArt id={id} rough />
        </g>
        <g transform="translate(706 170) scale(.42)">
          <GolgiArt id={id} />
        </g>
        <path d="M160 143L116 79H43M587 151L535 78H467" className="figure-leader" />
        <text x="43" y="69" className="figure-small">
          Nucleoid · no envelope
        </text>
        <text x="467" y="68" className="figure-small">
          Nucleus · double envelope
        </text>
        <text x="28" y="271" className="figure-small">
          One compartment, with DNA in the cytosol
        </text>
        <text x="442" y="271" className="figure-small">
          Membranes form specialized compartments
        </text>
      </svg>
      <figcaption>
        Representative cells, independently enlarged. The two drawings do not show relative size.
      </figcaption>
    </figure>
  );
}

export function EnergyFigure() {
  const id = useId();
  return (
    <figure className="figure-panel">
      <svg
        viewBox="0 0 820 330"
        className="science-figure"
        role="img"
        aria-label="Glycolysis begins in the cytosol. Pyruvate enters the mitochondrial matrix; oxidative phosphorylation runs on the folded inner membrane."
      >
        <CellArtDefs id={id} />
        <defs>
          <marker
            id={`${id}-arrow`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10Z" fill="var(--color-accent)" />
          </marker>
        </defs>
        <rect x="25" y="56" width="229" height="219" rx="18" fill="var(--color-bg)" />
        <text x="45" y="86" className="figure-label">
          Cytosol
        </text>
        <path
          d="M90 113L112 125V150L90 163L68 150V125Z"
          fill={`url(#${id}-gold)`}
          stroke="var(--bio-gold-edge)"
          strokeWidth="2"
        />
        <text x="130" y="143" className="figure-label">
          Glucose
        </text>
        <text x="130" y="187" className="figure-small">
          Glycolysis
        </text>
        <path d="M90 176V208" className="figure-flow" markerEnd={`url(#${id}-arrow)`} />
        <circle cx="79" cy="232" r="9" fill="var(--bio-coral)" />
        <circle cx="101" cy="232" r="9" fill="var(--bio-coral)" />
        <text x="130" y="237" className="figure-label">
          Pyruvate
        </text>
        <path
          d="M236 226C295 226 278 180 339 180"
          className="figure-flow"
          markerEnd={`url(#${id}-arrow)`}
        />
        <g transform="translate(539 166) scale(2.45)">
          <MitochondrionArt id={id} />
        </g>
        <path
          d="M447 84L401 49H308M549 185L535 284H447M647 137L712 76H789"
          className="figure-leader"
        />
        <text x="308" y="40" className="figure-label">
          Outer membrane
        </text>
        <text x="447" y="301" className="figure-label">
          Matrix
        </text>
        <text x="789" y="41" textAnchor="end" className="figure-label">
          Folded inner membrane
        </text>
        <text x="447" y="319" className="figure-small">
          Citric acid cycle
        </text>
        <text x="789" y="59" textAnchor="end" className="figure-small">
          Oxidative phosphorylation
        </text>
      </svg>
      <figcaption>
        A map of the three locations. The inner membrane’s folds are called cristae; they provide
        more membrane area.
      </figcaption>
    </figure>
  );
}

export function InformationFigure() {
  const id = useId();
  return (
    <figure className="figure-panel">
      <svg
        viewBox="0 0 820 260"
        className="science-figure"
        role="img"
        aria-label="In this eukaryotic model DNA is transcribed into RNA in the nucleus. RNA exits to the cytosol, where a ribosome translates it into a polypeptide."
      >
        <CellArtDefs id={id} />
        <ellipse
          cx="190"
          cy="133"
          rx="153"
          ry="100"
          fill={`url(#${id}-blue)`}
          fillOpacity=".38"
          stroke="var(--bio-blue-edge)"
          strokeWidth="3"
        />
        <ellipse
          cx="190"
          cy="133"
          rx="145"
          ry="92"
          fill="none"
          stroke="var(--bio-blue)"
          strokeWidth="2"
        />
        <text x="190" y="65" textAnchor="middle" className="figure-label">
          Nucleus
        </text>
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <path d="M89 107C125 66 133 170 169 128S209 85 242 129" stroke="var(--bio-blue-edge)" />
          <path d="M89 132C125 173 133 69 169 111S209 154 242 110" stroke="var(--bio-blue)" />
        </g>
        {[101, 125, 149, 173, 197, 221].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${roundCoordinate(112 + Math.sin(i) * 9)}V${roundCoordinate(128 - Math.sin(i) * 9)}`}
            stroke="var(--bio-blue)"
            strokeWidth="2"
          />
        ))}
        <path
          d="M179 151C240 167 262 144 325 155S430 158 467 149S510 159 568 148S613 167 668 151"
          fill="none"
          stroke="var(--bio-gold)"
          strokeWidth="4"
        />
        <circle
          cx="338"
          cy="156"
          r="8"
          fill="var(--color-surface)"
          stroke="var(--bio-blue-edge)"
          strokeWidth="2"
        />
        <g transform="translate(539 147) scale(2.8)">
          <RibosomeArt id={id} />
        </g>
        <path
          d="M551 108L570 83L598 85L619 68L644 76"
          fill="none"
          stroke="var(--bio-coral-edge)"
          strokeWidth="3"
        />
        {[
          [570, 83],
          [598, 85],
          [619, 68],
          [644, 76],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="9"
            fill={`url(#${id}-coral)`}
            stroke="var(--bio-coral-edge)"
            strokeWidth="1.5"
          />
        ))}
        <text x="153" y="196" className="figure-label">
          DNA
        </text>
        <text x="389" y="191" className="figure-label">
          RNA message
        </text>
        <text x="565" y="220" className="figure-label">
          Ribosome
        </text>
        <text x="656" y="70" className="figure-label">
          Polypeptide
        </text>
        <text x="480" y="40" className="figure-small">
          Cytosol
        </text>
      </svg>
      <figcaption>
        Transcription → RNA processing and export → translation. Simplified overview; the exercise
        below uses a specific coding stretch.
      </figcaption>
    </figure>
  );
}

export function ScalePortrait({ kind }: { kind: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 360 230"
      className="science-figure scale-portrait"
      role="img"
      aria-label={`Representative ${kind} illustration, independently enlarged rather than drawn at comparative scale`}
    >
      <CellArtDefs id={id} />
      <g transform="translate(180 115)">
        {kind === "mito" ? (
          <g transform="scale(1.55)">
            <MitochondrionArt id={id} />
          </g>
        ) : null}
        {kind === "bact" ? (
          <g transform="translate(-28 0) scale(.85)">
            <BacteriumArt id={id} />
          </g>
        ) : null}
        {kind === "ribo" ? (
          <g transform="scale(4.8)">
            <RibosomeArt id={id} />
          </g>
        ) : null}
        {kind === "cell" || kind === "egg" ? (
          <>
            <ellipse
              rx={kind === "egg" ? 87 : 132}
              ry="86"
              fill={`url(#${id}-fluid)`}
              stroke="var(--bio-boundary)"
              strokeWidth="4"
            />
            {kind === "egg" ? (
              <>
                <circle r="80" fill="none" stroke="var(--bio-coral)" strokeWidth="4" />
                <g transform="scale(.4)">
                  <NucleusArt id={id} />
                </g>
              </>
            ) : (
              <>
                <g transform="translate(-30 0) scale(.65)">
                  <NucleusArt id={id} />
                </g>
                <g transform="translate(72 -34) scale(.5)">
                  <MitochondrionArt id={id} />
                </g>
                <g transform="translate(24 53) scale(.45)">
                  <ERArt id={id} rough />
                </g>
              </>
            )}
          </>
        ) : null}
        {kind === "dna" ? (
          <g fill="none" strokeLinecap="round">
            <path
              d="M-112-40C-62 82-32-81 16-35S68 83 118-43"
              stroke="var(--bio-blue-edge)"
              strokeWidth="9"
            />
            <path
              d="M-112 40C-62-82-32 81 16 35S68-83 118 43"
              stroke="var(--bio-teal)"
              strokeWidth="9"
            />
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                d={`M${-104 + i * 17} ${roundCoordinate(Math.cos(i / 2) * 31)}V${roundCoordinate(-Math.cos(i / 2) * 31)}`}
                stroke="var(--bio-gold)"
                strokeWidth="4"
              />
            ))}
          </g>
        ) : null}
        {kind === "virus" ? (
          <>
            <path
              d="M0-80L69-40V40L0 80L-69 40V-40Z"
              fill={`url(#${id}-blue)`}
              stroke="var(--bio-blue-edge)"
              strokeWidth="4"
            />
            <path
              d="M0-80V80M-69-40L69 40M69-40L-69 40M0-80L-69 40M0-80L69 40M0 80L-69-40M0 80L69-40"
              fill="none"
              stroke="var(--bio-blue-light)"
              strokeWidth="2"
            />
          </>
        ) : null}
        {kind === "protein" ? (
          <>
            <path
              d="M-100 33C-114-30-37-76-13-29S-76 67-37 63S19-103 68-55S-13 21 32 62S126 32 105-29"
              fill="none"
              stroke="var(--bio-blue-edge)"
              strokeWidth="21"
              strokeLinecap="round"
            />
            <path
              d="M-100 28C-114-35-37-81-13-34S-76 62-37 58S19-108 68-60S-13 16 32 57S126 27 105-34"
              fill="none"
              stroke="var(--bio-blue-light)"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </>
        ) : null}
        {kind === "human" ? (
          <g fill="var(--bio-teal)" stroke="var(--bio-teal-edge)" strokeWidth="3">
            <circle cy="-73" r="17" />
            <path d="M-22-44Q0-57 22-44L42 9Q45 20 35 22L20-6L17 88H3L0 24L-3 88H-17L-20-6L-35 22Q-45 20-42 9Z" />
          </g>
        ) : null}
        {kind === "heart" ? (
          <>
            <path
              d="M-55-51C-17-76 57-36 68 7S-14 91-20 91S-89 27-81-10S-74-38-55-51Z"
              fill={`url(#${id}-coral)`}
              stroke="var(--bio-coral-edge)"
              strokeWidth="4"
            />
            <path
              d="M-28-53V-85Q-28-102-4-96V-56M12-53V-75Q23-95 47-68"
              fill="none"
              stroke="var(--bio-coral-edge)"
              strokeWidth="17"
            />
            <path
              d="M-26-39L-8 23L-20 75M-8 23L38 5M-12-14L-49 13"
              fill="none"
              stroke="var(--bio-coral-light)"
              strokeWidth="3"
            />
          </>
        ) : null}
        {kind === "ant" ? (
          <g stroke="var(--bio-coral-edge)" strokeWidth="4" fill="var(--bio-coral)">
            <ellipse cx="-52" cy="10" rx="34" ry="26" />
            <ellipse cx="8" cy="2" rx="26" ry="20" />
            <circle cx="58" cy="-12" r="20" />
            <path
              d="M70-26L92-52M48-28L58-56"
              fill="none"
              strokeLinecap="round"
            />
            <g strokeLinecap="round">
              <path d="M-64 30L-84 78M-40 32L-52 80M-16 30L-22 78" fill="none" />
              <path d="M-4 28L4 76M20 26L32 74M-72-12L-104-30M-64-20L-100-46" fill="none" />
            </g>
            <circle cx="64" cy="-16" r="4" fill="var(--bio-coral-edge)" stroke="none" />
          </g>
        ) : null}
      </g>
    </svg>
  );
}
