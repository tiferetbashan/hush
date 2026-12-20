import Link from "next/link";
// הסמל, המכונית (טיוטה עד ש-Magnific מחובר), ומקום לתמונה שממתינה.

export function Mark({ air = "var(--signal)" }: { air?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3" y="3" width="8" height="34" fill="currentColor" />
      <rect x="29" y="3" width="8" height="34" fill="currentColor" />
      <rect x="14" y="14" width="12" height="7" fill="currentColor" />
      <rect x="14" y="24" width="12" height="1.6" fill={air} />
    </svg>
  );
}

export function Wordmark({ size = 30, href = "/", air }: { size?: number; href?: string; air?: string }) {
  return (
    <Link href={href} className="wordmark" style={{ fontSize: size }} aria-label="HUSH, לדף הבית">
      <Mark air={air} />
      HUSH
    </Link>
  );
}

/** שרטוט טיוטה של המכונית. גוף מואר מלמטה בצהוב, כמו בשפת התמונות. */
export function CarSvg({ air = true, field = false, label = true, className }: { air?: boolean; field?: boolean; label?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true" style={{ width: "100%", height: "100%", overflow: "visible" }}>
      <defs>
        <linearGradient id="hush-lit" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--signal)", stopOpacity: 0.5 }} />
          <stop offset=".3" stopColor="#1b2a40" />
          <stop offset="1" stopColor="#09111d" />
        </linearGradient>
        <radialGradient id="hush-sh" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {field && (
        <g fill="none" style={{ stroke: "var(--signal)", strokeOpacity: 0.22 }} strokeWidth=".6">
          <path d="M70,112 C110,150 290,150 330,112" />
          <path d="M80,112 C120,140 280,140 320,112" />
          <path d="M95,112 C130,131 270,131 305,112" />
          <path d="M70,112 C40,128 20,140 0,142" />
          <path d="M330,112 C360,128 380,140 400,142" />
        </g>
      )}
      {field && <ellipse cx="205" cy="146" rx="175" ry="5" fill="url(#hush-sh)" />}
      <g transform="translate(0,22)">
        <path d="M18,74 L40,62 Q70,54 120,50 L168,33 Q200,25 240,27 L292,33 Q332,39 362,52 L386,60 Q394,66 389,74 Z" fill="url(#hush-lit)" />
        <path d="M176,36 Q206,29 240,31 L274,36 L264,46 L186,48 Z" fill="#2c3d57" />
        <circle cx="92" cy="76" r="15" fill="#060b13" />
        <circle cx="318" cy="76" r="15" fill="#060b13" />
        <circle cx="92" cy="76" r="15" fill="none" style={{ stroke: "var(--signal)", strokeOpacity: 0.45 }} />
        <circle cx="318" cy="76" r="15" fill="none" style={{ stroke: "var(--signal)", strokeOpacity: 0.45 }} />
      </g>
      {air && <rect className="air" x="50" y="111" width="310" height="1.5" style={{ fill: "var(--signal)" }} />}
      {label && (
        <g fontFamily="var(--f-read)" fontSize="7" style={{ fill: "var(--signal)" }} direction="ltr">
          <line x1="372" y1="98" x2="372" y2="111" style={{ stroke: "var(--signal)" }} strokeWidth=".7" />
          {/* משמאל לקו המידה, בתוך השרטוט: בטלפון צר הוא נחתך בקצה המסך */}
          <text x="368" y="107" textAnchor="end">14 mm</text>
        </g>
      )}
    </svg>
  );
}

/** מקום מסומן לתמונה שתיווצר ב-Magnific. */
export function Pending({ what, className, style }: { what: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`pending ${className ?? ""}`} style={style} role="img" aria-label={`מקום לתמונה: ${what}`}>
      <span className="tag">ממתין ל-Magnific</span>
      <p>{what}</p>
    </div>
  );
}
