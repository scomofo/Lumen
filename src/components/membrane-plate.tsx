import { useId } from "react";
import { CellArtDefs } from "@/components/cell-art";

export function MembranePlate({
  cholesterol,
  channel,
  sugar,
}: {
  cholesterol: boolean;
  channel: boolean;
  sugar: boolean;
}) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 820 350"
      className="membrane-plate science-figure"
      role="img"
      aria-label="Phospholipid bilayer: hydrophilic heads face the extracellular fluid and cytosol, hydrophobic tails face inward. Optional cholesterol, a channel with a pore, and an outward-facing glycoprotein."
    >
      <CellArtDefs id={id} />
      <rect
        x="20"
        y="55"
        width="780"
        height="77"
        rx="12"
        fill="var(--bio-water-light)"
        opacity=".08"
      />
      <rect
        x="20"
        y="246"
        width="780"
        height="67"
        rx="12"
        fill="var(--bio-fluid-light)"
        opacity=".07"
      />
      <rect x="20" y="145" width="780" height="87" fill="var(--bio-gold)" opacity=".09" />
      <text x="24" y="33" className="membrane-label">
        Extracellular fluid
      </text>
      <text x="24" y="336" className="membrane-label">
        Cytosol
      </text>
      {Array.from({ length: 21 }, (_, i) => {
        const x = 49 + i * 36;
        if ((channel && x > 330 && x < 411) || (sugar && x > 591 && x < 639)) return null;
        return (
          <g key={i}>
            <path
              d={`M${x - 4} 149L${x - 8} 160L${x - 4} 173L${x - 8} 187M${x + 4} 149L${x + 9} 161L${x + 5} 175L${x + 8} 190M${x - 4} 226L${x - 8} 214L${x - 3} 201L${x - 7} 192M${x + 4} 226L${x + 8} 214L${x + 4} 201L${x + 9} 190`}
              fill="none"
              stroke="var(--bio-gold)"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
            <circle
              cx={x}
              cy="138"
              r="11"
              fill={`url(#${id}-teal)`}
              stroke="var(--bio-teal-light)"
              strokeWidth="1"
            />
            <circle
              cx={x}
              cy="238"
              r="11"
              fill={`url(#${id}-teal)`}
              stroke="var(--bio-teal-light)"
              strokeWidth="1"
            />
          </g>
        );
      })}
      {cholesterol ? (
        <g className="specimen-detail" data-feature="cholesterol">
          {[185, 281, 505].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 178)`}
              fill="var(--bio-gold-light)"
              stroke="var(--bio-gold-edge)"
              strokeWidth="1.5"
            >
              {[-16, -3, 10].map((y) => (
                <path
                  key={y}
                  d={`M0 ${y - 8}L7 ${y - 4}V${y + 4}L0 ${y + 8}L-7 ${y + 4}V${y - 4}Z`}
                />
              ))}
              <path d="M0 17L8 22L5 32H-5L-8 22Z" />
              <path d="M0-24V-34" />
              <circle cy="-36" r="3" />
            </g>
          ))}
        </g>
      ) : null}
      {channel ? (
        <g className="specimen-detail" data-feature="channel">
          <rect
            x="367"
            y="123"
            width="13"
            height="132"
            rx="6"
            fill="var(--bio-water-light)"
            opacity=".45"
          />
          <path
            d="M354 111Q333 112 334 133L344 186Q331 211 337 241Q340 260 357 261Q367 261 369 248V127Q367 112 354 111Z"
            fill={`url(#${id}-blue)`}
            stroke="var(--bio-blue-light)"
            strokeWidth="2"
          />
          <path
            d="M393 111Q414 112 413 133L403 186Q416 211 410 241Q407 260 390 261Q380 261 378 248V127Q380 112 393 111Z"
            fill={`url(#${id}-blue)`}
            stroke="var(--bio-blue-light)"
            strokeWidth="2"
          />
          <path
            d="M350 129Q348 153 355 177M396 129Q398 153 391 177"
            className="art-highlight"
            strokeWidth="3"
          />
          <path d="M373 271V291" fill="none" stroke="var(--color-plate)" />
          <text x="373" y="313" textAnchor="middle" className="membrane-label">
            Channel protein
          </text>
        </g>
      ) : null}
      {sugar ? (
        <g className="specimen-detail" data-feature="glycoprotein">
          <path
            d="M610 115Q591 128 602 155L609 199Q596 224 609 245Q619 257 635 243L628 207L639 159Q644 132 632 120Q620 108 610 115Z"
            fill={`url(#${id}-blue)`}
            stroke="var(--bio-blue-light)"
            strokeWidth="2"
          />
          <path
            d="M620 121V94L600 73M620 94L642 76M600 73L593 49M600 73L576 76"
            fill="none"
            stroke="var(--bio-gold-light)"
            strokeWidth="3"
          />
          {[
            [620, 94],
            [600, 73],
            [642, 76],
            [593, 49],
            [576, 76],
          ].map(([x, y]) => (
            <path
              key={x}
              d={`M${x} ${y - 7}L${x + 7} ${y - 3}V${y + 4}L${x} ${y + 8}L${x - 7} ${y + 4}V${y - 3}Z`}
              fill={`url(#${id}-gold)`}
              stroke="var(--bio-gold-light)"
              strokeWidth="1"
            />
          ))}
          <text x="666" y="69" className="membrane-label">
            Sugar chain
          </text>
          <text x="620" y="313" textAnchor="middle" className="membrane-label">
            Glycoprotein
          </text>
          <path d="M620 263V291" stroke="var(--color-plate)" />
        </g>
      ) : null}
      <text x="57" y="89" className="membrane-small">
        Water-facing heads
      </text>
      <path d="M151 95L164 127" stroke="var(--color-plate)" strokeWidth="1" />
      <text x="212" y="89" className="membrane-small">
        Water-avoiding tails
      </text>
      <path d="M262 95L267 177" stroke="var(--color-plate)" strokeWidth="1" />
      {cholesterol ? (
        <>
          <text x="110" y="310" className="membrane-small">
            Cholesterol among the tails
          </text>
          <path d="M184 213V290" fill="none" stroke="var(--color-plate)" strokeWidth="1" />
        </>
      ) : null}
    </svg>
  );
}
