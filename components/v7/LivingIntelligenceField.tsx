import { useId } from "react";

/**
 * OneAI signature: a self-contained, deterministic vector instrument.
 * A deliberate design mark, not a rendering of a live model, physical chip or
 * a production system topology. No external images, fonts or WebGL are loaded.
 */
export function LivingIntelligenceField({ variant = "pearl" }: { variant?: "pearl" | "nocturne" | "research" }) {
  const uid = useId().replace(/:/g, "");
  const pearl = variant === "pearl";
  const research = variant === "research";
  const ink = pearl ? "#696582" : research ? "#817A9C" : "#BBC3E8";
  const glow = pearl ? "#AFAACA" : research ? "#CDD1E2" : "#8B9DD6";
  const layers = Array.from({ length: 22 }, (_, i) => i);
  const tendrils = Array.from({ length: 12 }, (_, i) => i);
  return <div className={`v72-identity-field v72-identity-field-${variant}`} aria-hidden="true">
    <svg viewBox="0 0 700 700" focusable="false" role="presentation" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id={uid + "-core"} cx="32%" cy="25%" r="77%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".96" />
          <stop offset="12%" stopColor="#DDE6F0" />
          <stop offset="29%" stopColor={glow} />
          <stop offset="49%" stopColor={pearl ? "#646980" : "#475779"} />
          <stop offset="62%" stopColor="#D7D3E6" />
          <stop offset="82%" stopColor={ink} />
          <stop offset="100%" stopColor="#242A43" />
        </radialGradient>
        <radialGradient id={uid + "-mist"}>
          <stop offset="0" stopColor={glow} stopOpacity=".43" />
          <stop offset=".5" stopColor={glow} stopOpacity=".11" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={uid + "-stroke"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={ink} stopOpacity=".05" />
          <stop offset=".48" stopColor={ink} stopOpacity=".56" />
          <stop offset="1" stopColor={ink} stopOpacity=".07" />
        </linearGradient>
      </defs>
      <circle cx="350" cy="350" r="316" fill={`url(#${uid}-mist)`} />
      <g className="v72-field-spine">
        {layers.map(i => <ellipse key={i} cx="350" cy="350" rx={176 + i * 5} ry={244 - i * 4} fill="none" stroke={`url(#${uid}-stroke)`} strokeWidth={i % 5 === 0 ? "1.1" : ".5"} transform={`rotate(${i * 7.25 - 77} 350 350)`} />)}
      </g>
      <g className="v72-field-fibers">
        {tendrils.map(i => <path key={i} d={`M ${60 + i * 10} ${160 + i * 25} Q ${350 + i * 5} ${52 + i * 10} ${630 - i * 12} ${510 - i * 14}`} stroke={ink} strokeWidth=".45" opacity={.13 + i * .016} fill="none"/>)}
      </g>
      <g className="v72-field-heart">
        <path d="M355 210 C455 181 535 263 513 361 C499 463 418 532 317 509 C215 490 170 395 202 302 C226 233 293 222 355 210Z" fill={`url(#${uid}-core)`} opacity=".95" />
        <path d="M218 330 C248 232 425 201 487 303" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".55"/>
        <path d="M233 422 C320 510 453 470 497 368" fill="none" stroke="#F3EAF9" strokeWidth="1" opacity=".36"/>
      </g>
      <g fill={glow}>
        <circle cx="130" cy="268" r="3" />
        <circle cx="571" cy="449" r="2" />
        <circle cx="444" cy="102" r="2.5" />
        <circle cx="297" cy="620" r="2" />
      </g>
    </svg>
    <span className="v72-field-label">ONE / LIVING INTELLIGENCE</span>
  </div>;
}
