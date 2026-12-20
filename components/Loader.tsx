"use client";
import { useEffect, useRef, useState } from "react";

/**
 * הלואודר: 96 דציבל יורדים ל-0, ואז האתר נפתח. פעם אחת בביקור.
 * ההתקדמות לפי זמן ולא לפי פריימים, עם Math.max(0, ...) (bugs.md), ועצירה מובטחת אחרי שנייה.
 * בלי JS או עם reduced-motion הוא בכלל לא מוצג (globals.css), וגם אם React לא עלה הוא נעלם לבד אחרי 4 שניות.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // כבר ראו אותו, או ביקשו פחות תנועה: ה-CSS כבר מסתיר אותו (display:none), אין מה להריץ
    if (html.classList.contains("seen") || reduce) return;
    const D = 1000; // היה 1.8 שניות: משקיע שמגיע ממייל לא צריך לחכות
    const t0 = performance.now();
    let raf = 0;
    const finish = () => {
      root.current?.classList.add("done");
      try { sessionStorage.setItem("hush.seen", "1"); } catch {}
      window.setTimeout(() => setGone(true), 700);
    };
    const tick = (now: number) => {
      const p = Math.min(Math.max(0, now - t0) / D, 1);
      const e = 1 - Math.pow(1 - p, 4);
      if (num.current) num.current.textContent = String(Math.round(96 * (1 - e)));
      if (line.current) line.current.style.transform = `scaleX(${e})`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    const guard = window.setTimeout(finish, D + 400); // חלונית מוסתרת: rAF כמעט לא רץ
    return () => { cancelAnimationFrame(raf); window.clearTimeout(guard); };
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={root} role="status" aria-label="טוען: הרעש יורד לאפס">
      <span className="db" aria-hidden="true">
        <span ref={num}>96</span>
        <small className="mono">dB</small>
      </span>
      <span className="line" aria-hidden="true"><i ref={line} /></span>
      <button
        type="button"
        className="btn ghost sm skipl"
        onClick={() => {
          root.current?.classList.add("done");
          try { sessionStorage.setItem("hush.seen", "1"); } catch {}
          document.documentElement.style.setProperty("--enter-delay", "0.1s");
          window.setTimeout(() => setGone(true), 600);
        }}
      >
        דלגו
      </button>
    </div>
  );
}
