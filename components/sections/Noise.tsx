"use client";
import { noise } from "@/lib/content";
import Photo from "@/components/Photo";
import track from "@/assets/img/noise.webp";
import { useInView } from "@/components/useInView";
import Marks from "@/components/Marks";
import NoiseRuler from "@/components/NoiseRuler";

/** הרעש: המספרים מטושטשים כמו רעש ומתחדדים כשהם נכנסים (rb-speeding-text, מוסב). התמונה במסכה של קוץ קצף. */
export default function Noise() {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <section className="zone noise" id="noise" ref={ref} aria-labelledby="noise-title">
      <Marks db={96} log="REF · TRACKSIDE · 1.5 m · 130 dB(A)" />
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">NOISE</span>
          <span>הבעיה</span>
        </div>
        <div className="grid">
          <div>
            <h2 id="noise-title" className={`giant-n speed ${inView ? "in" : ""}`}>
              130<small className="mono">dB</small>
              <span className="sr-only"> דציבל</span>
            </h2>
            <p className="lede">{noise.lede}</p>
            <ul className="facts">
              {noise.facts.map((f, i) => (
                <li key={f.n}>
                  <b className={`speed ${inView ? "in" : ""}`} style={{ transitionDelay: `${0.25 + i * 0.12}s` }}>{f.n}</b>
                  <span>{f.t}</span>
                </li>
              ))}
            </ul>
            <p className="micro" style={{ marginTop: 14 }}>כל הנתונים בדיוניים.</p>
          </div>
          <Photo className="photo" src={track} alt="מסלול מירוץ רגיל אחרי נסיעה: סימני צמיגים, שאריות גומי ואבק באוויר" sizes="(max-width: 900px) 360px, 42vw" />
        </div>
        <NoiseRuler />
      </div>
    </section>
  );
}
