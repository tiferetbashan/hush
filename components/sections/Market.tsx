"use client";
import { market } from "@/lib/content";
import { useInView } from "@/components/useInView";
import Photo from "@/components/Photo";
import circuit from "@/assets/img/market.webp";
import Marks from "@/components/Marks";

/** השוק: האזור הבהיר היחיד באתר. ספרות מתגלגלות כמו מונה של מכשיר (rb-Counter, מוסב). */
function Roll({ to, on }: { to: number; on: boolean }) {
  return (
    <span className="roll" aria-hidden="true">
      <span style={{ transform: `translateY(${on ? -to * 0.8 : 0}em)` }}>
        {Array.from({ length: 10 }, (_, i) => <i key={i}>{i}</i>)}
      </span>
    </span>
  );
}

const Wedge = () => (
  <svg viewBox="0 0 30 26" aria-hidden="true">
    <path d="M0 26L15 0l15 26z" fill="currentColor" opacity=".9" />
    <path d="M15 0l15 26H15z" fill="currentColor" opacity=".45" />
  </svg>
);

export default function Market() {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <section className="zone market" id="market" ref={ref} aria-labelledby="market-title">
      <Marks db={6} log="MARKET MODEL v3 · 2026 · DEMO DATA" />
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">MARKET</span>
          <span>השוק</span>
        </div>
        <div className="grid">
          <div>
            <h2 id="market-title" className="counter">
              <Roll to={8} on={inView} />
              <span>.</span>
              <Roll to={4} on={inView} />
              <span className="unit">$B</span>
              <span className="sr-only">8.4 מיליארד דולר</span>
            </h2>
            <p className="cap">{market.cap}</p>
            <span className="tag" style={{ marginTop: 14 }}>נתון בדיוני</span>
            <Photo className="visual" src={circuit} alt="מסלול מירוץ פרטי מואר בלילה, ליד עיר, במבט מלמעלה" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <ol className="segs">
            {market.segs.map((s) => (
              <li key={s}>
                <Wedge />
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
