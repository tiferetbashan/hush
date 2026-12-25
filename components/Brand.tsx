import Link from "next/link";
import car from "@/assets/img/car.webp";
// הסמל והמכונית.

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

/**
 * המכונית מהצד, צילום על רקע שקוף, עם קו האוויר, שדה המגנט והמידה מעליה.
 * עם field הקנבס כולו גלוי. בלי field תחתית המסגרת היא המסלול: עם air היא מרחפת מעליו, ובלי air היא עומדת עליו.
 */
export function CarSvg({ air = true, field = false, label = true, className }: { air?: boolean; field?: boolean; label?: boolean; className?: string }) {
  return (
    <svg viewBox={`0 ${field ? 0 : air ? -38 : -50} 400 150`} preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true" style={{ width: "100%", height: "100%", overflow: "visible" }}>
      <defs>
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
      <image href={car.src} x="12" y={100 - (376 * car.height) / car.width} width="376" height={(376 * car.height) / car.width} />
      {air && <rect className="air" x="50" y="111" width="310" height="1.5" style={{ fill: "var(--signal)" }} />}
      {label && (
        <g fontFamily="var(--f-read)" fontSize="7" style={{ fill: "var(--signal)" }} direction="ltr">
          <line x1="372" y1="101" x2="372" y2="111" style={{ stroke: "var(--signal)" }} strokeWidth=".7" />
          {/* משמאל לקו המידה, בתוך השרטוט: בטלפון צר הוא נחתך בקצה המסך */}
          <text x="368" y="107" textAnchor="end">14 mm</text>
        </g>
      )}
    </svg>
  );
}
