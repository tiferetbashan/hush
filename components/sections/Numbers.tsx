"use client";
import { numbers } from "@/lib/content";
import { useInView } from "@/components/useInView";
import Stamp from "@/components/Stamp";
import { Mark } from "@/components/Brand";
import Marks from "@/components/Marks";

/** המספרים: עמודות עם קווים דקים, ומדי מחוג שעולים פעם אחת (rb-instrument-dial, מוסב לדציבלים). */
function Dial({ deg }: { deg: number }) {
  const ticks = Array.from({ length: 19 }, (_, i) => -90 + i * 10);
  return (
    <svg className="dial" viewBox="0 0 200 112" aria-hidden="true">
      <path d="M12,100 A88,88 0 0 1 188,100" fill="none" stroke="var(--foam-12)" strokeWidth="1.5" />
      {ticks.map((t, i) => {
        const r = (t * Math.PI) / 180;
        const r1 = i % 3 === 0 ? 74 : 80;
        return (
          <line key={t} x1={100 + Math.sin(r) * r1} y1={100 - Math.cos(r) * r1} x2={100 + Math.sin(r) * 88} y2={100 - Math.cos(r) * 88} stroke={i % 3 === 0 ? "var(--foam-70)" : "var(--foam-40)"} strokeWidth="1" />
        );
      })}
      <g className="needle" style={{ ["--deg" as string]: `${deg}deg` }}>
        <line x1="100" y1="100" x2="100" y2="22" stroke="var(--signal)" strokeWidth="2" />
      </g>
      <circle cx="100" cy="100" r="5" fill="var(--signal)" />
    </svg>
  );
}

export default function Numbers() {
  const [ref, inView] = useInView<HTMLElement>("0px 0px -25% 0px");
  return (
    <section className={`zone numbers ${inView ? "in" : ""}`} id="numbers" ref={ref} aria-labelledby="numbers-title">
      <Marks db={14} log="RUN 12 · HX-01 · CHAMBER B · 21.4°C" />
      <div className="wrap">
        <div className="head-row">
          <div>
            <div className="zone-label" style={{ marginBottom: 14 }}>
              <span className="mono">14 dB</span>
              <span>אב-הטיפוס</span>
            </div>
            <h2 id="numbers-title" className="sub" style={{ margin: 0 }}>מה כבר נמדד באב-טיפוס 1</h2>
          </div>
          <span className="tag">כל הנתונים בדיוניים</span>
        </div>
        <div className="cols">
          {numbers.map((n) => (
            <div className="col" key={n.u}>
              <Dial deg={n.deg} />
              <div className="n">
                {n.v}
                <small className="mono">{n.u}</small>
              </div>
              <span>{n.t}</span>
            </div>
          ))}
          <div className="stampcol">
            <Stamp
              text="0 DB · נבדק בשקט · הדגמה · 3 פטנטים ממתינים · "
              center={<span style={{ display: "block", width: 46, height: 46, color: "var(--signal)" }}><Mark /></span>}
              size={230}
              rotate={-8}
              color="var(--signal)"
              fontSize={14}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
