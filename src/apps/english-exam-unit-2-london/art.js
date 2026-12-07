// Inline SVG artwork for the London test app (double-decker bus, wheelchair, Tube sign, arrow,
// stop sign, clock, ghost, Big Ben, pen and trophy). Line art uses currentColor so it follows the theme.

const LN = 'stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';

const ART = {
  bus: svg(`<rect x="14" y="20" width="72" height="58" rx="8" fill="var(--accent)" ${LN}/>
    <path d="M14 48 H86" ${LN}/>
    <rect x="21" y="27" width="16" height="13" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/><rect x="42" y="27" width="16" height="13" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/><rect x="63" y="27" width="16" height="13" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/>
    <rect x="21" y="54" width="16" height="12" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/><rect x="42" y="54" width="16" height="12" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/><rect x="63" y="54" width="10" height="20" rx="2" fill="var(--card)" ${LN} stroke-width="2.4"/>
    <circle cx="30" cy="80" r="7" fill="var(--pen)" ${LN}/><circle cx="70" cy="80" r="7" fill="var(--pen)" ${LN}/>`),
  wheel: svg(`<circle cx="44" cy="62" r="24" fill="none" ${LN}/><circle cx="44" cy="62" r="4" fill="currentColor"/>
    <path d="M44 38 V86 M20 62 H68 M27 45 L61 79 M61 45 L27 79" stroke="currentColor" stroke-width="1.6" opacity=".5"/>
    <path d="M30 22 L40 60 H66 L76 84" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="76" cy="86" r="5" fill="var(--pen)" ${LN} stroke-width="2.4"/>
    <path d="M26 22 H38" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>`),
  tube: svg(`<circle cx="50" cy="50" r="30" fill="none" stroke="var(--accent)" stroke-width="13"/>
    <rect x="10" y="41" width="80" height="18" rx="2" fill="var(--pen)" ${LN} stroke-width="2.4"/>
    <path d="M24 50 H76" stroke="var(--card)" stroke-width="4" stroke-dasharray="6 4"/>`),
  arrow: svg(`<path d="M14 66 Q40 30 70 36" fill="none" stroke="var(--pen)" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 22 L82 36 L62 52 Z" fill="var(--accent)" ${LN}/>
    <circle cx="16" cy="72" r="8" fill="var(--gold)" ${LN}/>
    <path d="M24 86 H86" ${LN} stroke-dasharray="4 7"/>`),
  no: svg(`<path d="M34 12 H66 L88 34 V66 L66 88 H34 L12 66 V34 Z" fill="var(--accent)" ${LN}/>
    <path d="M28 50 H72" stroke="var(--card)" stroke-width="10" stroke-linecap="round"/>`),
  clock: svg(`<circle cx="50" cy="54" r="32" fill="var(--card)" ${LN}/>
    <path d="M50 54 V34 M50 54 L64 62" ${LN} stroke-width="4"/>
    <path d="M20 22 L30 14 M80 22 L70 14" ${LN}/>
    <path d="M8 54 Q8 30 24 20" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/><path d="M92 54 Q92 30 76 20" fill="none" stroke="var(--accent-2)" stroke-width="4" stroke-linecap="round"/>`),
  ghost: svg(`<path d="M24 86 V44 Q24 16 50 16 Q76 16 76 44 V86 L68 78 L59 86 L50 78 L41 86 L32 78 Z" fill="var(--card)" ${LN}/>
    <circle cx="40" cy="44" r="4.5" fill="currentColor"/><circle cx="60" cy="44" r="4.5" fill="currentColor"/>
    <ellipse cx="50" cy="60" rx="6" ry="8" fill="var(--pen)"/>`),
  ben: svg(`<path d="M38 88 V32 H62 V88" fill="var(--gold)" ${LN}/>
    <path d="M38 32 L50 10 L62 32" fill="var(--pen)" ${LN}/>
    <circle cx="50" cy="44" r="8" fill="var(--card)" ${LN} stroke-width="2.4"/><path d="M50 44 V39 M50 44 H54" ${LN} stroke-width="2"/>
    <path d="M44 60 H56 M44 70 H56 M44 80 H56" ${LN} stroke-width="2"/>`),
  pen: svg(`<rect x="16" y="18" width="56" height="70" rx="6" fill="var(--card)" ${LN}/>
    <path d="M26 34 H62 M26 46 H62 M26 58 H50" stroke="var(--accent-2)" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 78 L84 28 L92 33 L64 83 L54 88 Z" fill="var(--accent)" ${LN}/>`),
  trophy: svg(`<path d="M32 16 H68 V40 Q68 60 50 62 Q32 60 32 40 Z" fill="var(--gold)" ${LN}/>
    <path d="M32 24 H20 Q18 42 34 46 M68 24 H80 Q82 42 66 46" fill="none" ${LN}/>
    <path d="M50 62 V74 M36 86 H64 V78 Q64 74 60 74 H40 Q36 74 36 78 Z" fill="var(--accent)" ${LN}/>`),
};
