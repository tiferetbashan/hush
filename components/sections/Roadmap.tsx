"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { roadmap } from "@/lib/content";
import Photo from "@/components/Photo";
import league from "@/assets/img/league.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * מפת דרכים: גלילה לצד (pin על העטיפה, תנועה על המסילה), וקו האוויר הצהוב נמתח לאורך הציר.
 * RTL: התוכן גולש שמאלה, ולכן x חיובי (gsap.md §6). בטלפון וב-reduced-motion: רשימה רגילה.
 */
export default function Roadmap() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = rail.current!;
        const dist = () => Math.max(0, track.getBoundingClientRect().width - window.innerWidth);
        gsap.to(track, {
          x: () => dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ".pin",
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + Math.max(dist(), window.innerHeight * 0.6),
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              track.style.setProperty("--p", self.progress.toFixed(3));
              // מונה התחנות והרמז: "שלב 2 מתוך 4", והרמז נעלם כשמגיעים לסוף
              const n = roadmap.length;
              if (count.current) count.current.textContent = String(Math.min(n, Math.round(self.progress * (n - 1)) + 1));
              hud.current?.classList.toggle("done", self.progress > 0.97);
            },
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="roadmap" id="roadmap" ref={root} aria-labelledby="roadmap-title">
      <div className="pin">
        <div className="intro">
          <h2 id="roadmap-title" className="giant" style={{ margin: 0 }}>2030</h2>
          <p>השנה שבה מירוץ שקט עולה לאוויר.</p>
          {/* רק כשהציר באמת זז לצד (מחשב, עם תנועה): מכריזים על זה לפני שהדף "נתקע" */}
          <div className="rail-hud" ref={hud} aria-hidden="true">
            <span className="mono"><span ref={count}>1</span> / {roadmap.length}</span>
            <span className="go">ממשיכים לגלול, הציר זז לצד <b>←</b></span>
          </div>
        </div>
        <div className="rail" ref={rail} data-layout-ok="גלילה לצד: הכרטיסים מחוץ למסך נכנסים בגלילה">
          <span className="airline" aria-hidden="true"><i /></span>
          <ol style={{ display: "contents", listStyle: "none" }}>
            {roadmap.map((s) => (
              <li key={s.y} className={`stop ${s.now ? "now" : ""}`}>
                <span className="y">{s.y}</span>
                <div>
                  {s.y === "2030" && <Photo className="league" src={league} alt="מכונית מרחפת מעל רמפה מגנטית מוארת בצהוב, במסלול הליגה בלילה" sizes="(max-width: 767px) 100vw, 44vw" />}
                  <p>{s.t}</p>
                  {s.now && <span className="tag" style={{ marginTop: 12, borderColor: "var(--signal)", color: "var(--signal)" }}>← הסבב הזה</span>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
