"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { moment } from "@/lib/content";
import { CarSvg } from "@/components/Brand";
import Photo from "@/components/Photo";
import circuit from "@/assets/img/takeoff.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * הרגע, אפקט החתימה: גלילה נעוצה (sticky ב-CSS, ההתקדמות מ-ScrollTrigger). המכונית עולה מהמסלול,
 * הצל נשאר על האספלט, והמכונית עוברת מול המילים.
 */
export default function Moment() {
  const root = useRef<HTMLElement>(null);
  const alt = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (c) => {
          if (c.conditions?.reduce) {
            // בלי תנועה: המכונית נשארת על המסלול (לא מכסה את הכותרת), והכיתוב מספר את ההמשך
            if (alt.current) alt.current.textContent = "0.00";
            return;
          }
          const PAUSE = 0.1;
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
            // מד הגובה לפי הזמן של הטיימליין עצמו, כך שהוא תמיד צמוד לתנועה של המכונית
            onUpdate: () => {
              const p = gsap.utils.clamp(0, 1, (tl.time() - PAUSE) / 0.62);
              if (alt.current) alt.current.textContent = (p * 3).toFixed(2);
            },
          });
          tl.to({}, { duration: PAUSE }) // רגע קצר של שקט לפני ההמראה
            // "והיא פשוט ממשיכה למעלה": המכונית עוברת מול המילים ויוצאת מהפריים למעלה. הצל נשאר על האספלט.
            .to(".car", { y: () => -window.innerHeight * 0.95, duration: 0.62, ease: "power2.inOut" })
            .to(".shadow", { scaleX: 0.4, autoAlpha: 0.3, duration: 0.62 }, "<")
            .to(".words", { scale: 0.94, duration: 0.62 }, "<")
            .fromTo(".tail", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.12, immediateRender: false }, "-=0.12")
            .to({}, { duration: 0.08 });
        },
        root
      );
    },
    { scope: root }
  );

  return (
    <section className="moment" id="moment" ref={root} aria-labelledby="moment-title">
      <div className="sticky">
        <div className="lbl zone-label" style={{ marginBottom: 0 }}>
          <span className="mono">TAKEOFF</span>
          <span>ההמראה</span>
        </div>
        <div className="alt" aria-hidden="true">
          <span className="v">
            <span ref={alt}>0.00</span>
            <small className="mono">m</small>
          </span>
          <div className="micro">גובה מעל המסלול</div>
        </div>
        <h2 id="moment-title" className="words">{moment.words}</h2>
        <div className="shadow" aria-hidden="true" />
        <div className="car" aria-hidden="true">
          <CarSvg label={false} air={false} />
        </div>
        <Photo className="track" src={circuit} alt="" sizes="max(100vw, 178vh)" position="50% 100%" />
        <p className="tail">{moment.tail}</p>
      </div>
    </section>
  );
}
