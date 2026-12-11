/**
 * Three original, lightweight SVG-driven sculptural scenes.
 * Rendered on the server. These are conceptual visual metaphors,
 * not representations of actual product topology or research results.
 */
export function CognitiveBloom() {
  const filaments = Array.from({length: 34},(_,i)=>i);
  return <div className="v82-bloom-art" aria-hidden="true">
    <svg viewBox="0 0 650 630" role="presentation" focusable="false">
      <defs>
        <radialGradient id="v82-bloom-light"><stop stopColor="#FFFFFF" stopOpacity=".85"/><stop offset=".5" stopColor="#BFC0DB" stopOpacity=".37"/><stop offset="1" stopColor="#BFC0DB" stopOpacity="0"/></radialGradient>
        <linearGradient id="v82-bloom-thread" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" stopOpacity=".92"/><stop offset=".42" stopColor="#8E91B9" stopOpacity=".88"/><stop offset=".75" stopColor="#E7D9F1" stopOpacity=".92"/><stop offset="1" stopColor="#8885AF" stopOpacity=".38"/></linearGradient>
        <linearGradient id="v82-bloom-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" stopOpacity=".72"/><stop offset=".38" stopColor="#CAC7E5" stopOpacity=".24"/><stop offset=".67" stopColor="#898EBA" stopOpacity=".5"/><stop offset="1" stopColor="#FAEFFC" stopOpacity=".18"/></linearGradient>
        <radialGradient id="v82-bloom-core" cx=".3" cy=".22"><stop stopColor="#FFFFFF"/><stop offset=".25" stopColor="#E7E4F7"/><stop offset=".65" stopColor="#9497BF"/><stop offset="1" stopColor="#555B80"/></radialGradient>
      </defs>
      <circle cx="325" cy="315" r="284" fill="url(#v82-bloom-light)"/>
      <g className="v82-bloom-volume">
        {Array.from({length:9},(_,i)=><ellipse key={i} cx="325" cy="315" rx={45+i*2} ry={175+i*3} fill="url(#v82-bloom-glass)" stroke="#EEE8FA" strokeOpacity=".3" strokeWidth=".9" transform={`rotate(${i*40} 325 315)`} opacity={.13+(i%4)*.035}/>)}
      </g>
      <g className="v82-bloom-filaments" fill="none" stroke="url(#v82-bloom-thread)">
        {filaments.map(i=><path key={i} d={`M ${325 + 9*Math.cos(i*.18)} ${315 + 9*Math.sin(i*.18)} C ${110+14*i} ${40+i*4} ${550-i*10} ${65+9*i} ${325+245*Math.cos(i*2.399)} ${315+235*Math.sin(i*2.399)}`} strokeWidth={i%5===0?"1.9":".8"} opacity={.32+(i%8)*.08}/>)}
      </g>
      <g className="v82-bloom-petals" fill="none" stroke="url(#v82-bloom-thread)">
        {Array.from({length:13},(_,i)=><ellipse key={i} cx="325" cy="315" rx={115+i*9} ry={225-i*6} transform={`rotate(${i*27.69} 325 315)`} strokeWidth=".95" opacity=".6"/>)}
      </g>
      <circle cx="325" cy="315" r="51" fill="url(#v82-bloom-core)" opacity=".96"/>
      <path d="M290 289C311 266 351 266 370 293" fill="none" stroke="#FFFFFF" strokeWidth="2.6" opacity=".8"/>
      <g fill="#B8A4D7"><circle cx="121" cy="221" r="4"/><circle cx="528" cy="376" r="3"/><circle cx="425" cy="115" r="2.5"/></g>
    </svg>
    <span>COGNITION / EMERGENCE</span>
  </div>;
}

export function HorizonSculpture() {
  const contour = Array.from({length:11},(_,i)=>i);
  return <div className="v82-horizon-art" aria-hidden="true">
    <svg viewBox="0 0 880 630" role="presentation" focusable="false" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="v82-horizon-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F5E9E0"/><stop offset=".6" stopColor="#E3CABC"/><stop offset="1" stopColor="#D8C5C6" stopOpacity="0"/></linearGradient>
        <linearGradient id="v82-horizon-metal" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#FFFFFF"/><stop offset=".24" stopColor="#E3E4E9"/><stop offset=".45" stopColor="#8F91B1"/><stop offset=".62" stopColor="#FEF5E8"/><stop offset="1" stopColor="#AC9BAF"/></linearGradient>
        <radialGradient id="v82-horizon-light"><stop stopColor="#FFF9F2" stopOpacity=".95"/><stop offset="1" stopColor="#FFF6F0" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="880" height="630" fill="url(#v82-horizon-sky)" opacity=".42"/>
      <ellipse cx="584" cy="255" rx="286" ry="228" fill="url(#v82-horizon-light)"/>
      <path className="v82-horizon-sheet" d="M-30 425C165 270 292 407 459 308C620 211 725 271 923 141L935 665H-30Z" fill="url(#v82-horizon-metal)" opacity=".9"/>
      <path d="M-30 425C165 270 292 407 459 308C620 211 725 271 923 141" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity=".75"/>
      <g className="v82-horizon-lines" fill="none" stroke="#EAE7F0" strokeOpacity=".5">
        {contour.map(i=><path key={i} d={`M-20 ${448+i*13} C170 ${298+i*10} 296 ${424+i*9} 468 ${330+i*8} S746 ${294+i*10} 920 ${168+i*11}`} strokeWidth=".8"/>)}
      </g>
      <path d="M0 550C260 440 405 510 540 420S800 352 880 355" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity=".6"/>
    </svg>
    <span>AN OPEN HORIZON / 2050 & BEYOND</span>
  </div>;
}

export function ConnectedRibbon() {
  return <div className="v82-ribbon-art" aria-hidden="true">
    <svg viewBox="0 0 780 570" role="presentation" focusable="false">
      <defs>
        <linearGradient id="v82-ribbon-a" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" stopOpacity=".95"/><stop offset=".28" stopColor="#CDD7E9" stopOpacity=".88"/><stop offset=".58" stopColor="#798CB4" stopOpacity=".72"/><stop offset=".85" stopColor="#F2E5F4" stopOpacity=".95"/><stop offset="1" stopColor="#FFFFFF" stopOpacity=".82"/></linearGradient>
        <linearGradient id="v82-ribbon-b" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#A9B1D8"/><stop offset=".24" stopColor="#FAFCFF"/><stop offset=".5" stopColor="#9F9FC5"/><stop offset=".75" stopColor="#FAF6FB"/><stop offset="1" stopColor="#7B91B4"/></linearGradient>
        <radialGradient id="v82-ribbon-halo"><stop stopColor="#FBFFFF" stopOpacity=".78"/><stop offset="1" stopColor="#E7F0F6" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="386" cy="278" rx="335" ry="230" fill="url(#v82-ribbon-halo)"/>
      <g className="v82-ribbon-strands">
        <path d="M-40 390C135 135 247 98 382 285S613 530 823 145" fill="none" stroke="url(#v82-ribbon-a)" strokeWidth="69" strokeLinecap="round" opacity=".85"/>
        <path d="M-42 183C159 448 257 483 383 276S605 78 830 370" fill="none" stroke="url(#v82-ribbon-b)" strokeWidth="55" strokeLinecap="round" opacity=".83"/>
        <path d="M-35 360C140 132 253 119 387 284S618 512 824 170" fill="none" stroke="#FFFFFF" strokeOpacity=".8" strokeWidth="4"/>
        <path d="M-35 203C166 445 269 456 384 281S609 96 829 349" fill="none" stroke="#FFFFFF" strokeOpacity=".74" strokeWidth="3"/>
      </g>
      <circle cx="387" cy="282" r="16" fill="#F9FCFF" opacity=".9"/>
    </svg>
    <span>INTELLIGENCE / CONNECTION / POSSIBILITY</span>
  </div>;
}
