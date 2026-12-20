"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { hero } from "@/lib/content";
import { CarSvg } from "@/components/Brand";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** הירו: מסך אחד בדיוק. המכונית עולה על השורה השנייה של הכותרת, ובגלילה עולה עוד והכותרת נעלמת מאחוריה. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".car-wrap", { yPercent: -22, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } });
        gsap.to("h1", { yPercent: 18, autoAlpha: 0.25, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <div>
        <div className="kicker">
          <span className="mono">{hero.kicker[0]}</span>
          <span>{hero.kicker[1]}</span>
        </div>
        <h1 id="hero-title">
          <em>0</em> דציבל
          <br />
          ב-300 קמ״ש
        </h1>
      </div>

      <div className="car-wrap" aria-hidden="true">
        <div className="car-move">
          <CarSvg field />
        </div>
      </div>

      <div className="bottom">
        <div>
          <p className="lead">
            <b>{hero.lead.strong}</b>
            {hero.lead.rest}
          </p>
          <div className="ctas">
            <a className="btn" href="#round" data-cta="hero" data-deck>
              {hero.cta} <span className="arr" aria-hidden="true">←</span>
            </a>
            <a className="btn ghost" href="#how">{hero.cta2}</a>
          </div>
        </div>
        <span className="hero-space" aria-hidden="true" />
      </div>
    </section>
  );
}
