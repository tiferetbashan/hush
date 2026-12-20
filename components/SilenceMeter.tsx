"use client";
import { useEffect, useRef } from "react";
import { chapters } from "@/lib/content";

/**
 * מד השקט (הרגע שלא קיים בשום ספרייה): יורד עם הגלילה מ-96 ל-0 לפי הפרקים.
 * תנועה מהירה של העכבר מקפיצה אותו לרגע, ועמידה במקום מחזירה אותו. בלי setState בכל פריים: כותבים ישר ל-DOM.
 */
export default function SilenceMeter() {
  const root = useRef<HTMLDivElement>(null);
  const val = useRef<HTMLSpanElement>(null);
  const bars = useRef<HTMLSpanElement>(null);
  const hint = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anchors: { el: HTMLElement; db: number }[] = [];
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) anchors.push({ el, db: c.db });
    }
    if (!anchors.length) return;
    const light = document.getElementById("market");
    const last = document.getElementById("round");
    const rail = document.getElementById("roadmap");
    let bump = 0;
    let shown = -1;
    let lastX = 0, lastY = 0, lastT = 0;
    let raf = 0;
    let running = true;

    const base = () => {
      const mid = window.innerHeight * 0.5;
      const pts = anchors.map((a) => {
        const r = a.el.getBoundingClientRect();
        return { y: r.top + r.height * 0.5, db: a.db };
      });
      if (mid <= pts[0].y) return pts[0].db;
      for (let i = 1; i < pts.length; i++) {
        if (mid <= pts[i].y) {
          const p = (mid - pts[i - 1].y) / Math.max(1, pts[i].y - pts[i - 1].y);
          return pts[i - 1].db + (pts[i].db - pts[i - 1].db) * p;
        }
      }
      return pts[pts.length - 1].db;
    };

    const render = () => {
      const v = Math.max(0, Math.min(120, Math.round(base() + bump)));
      if (v !== shown) {
        shown = v;
        if (val.current) val.current.textContent = String(v);
        root.current?.classList.toggle("zero", v === 0);
        root.current?.setAttribute("aria-label", `מד רעש: ${v} דציבל`);
        if (bars.current) {
          const kids = bars.current.children;
          for (let i = 0; i < kids.length; i++) {
            const wave = 0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + v * 0.13));
            (kids[i] as HTMLElement).style.height = `${Math.max(8, (v / 96) * 100 * wave)}%`;
          }
        }
      }
      if (hint.current) hint.current.style.opacity = window.scrollY > 200 ? "0" : "1";
      // הגענו לאפס באזור הסבב: המד נעלם (השקט הושג), וגם לא עולה על הטופס
      // וגם בזמן שמפת הדרכים נעוצה: הכרטיסים עוברים בפינה שלו
      const pinned = rail ? (() => { const r = rail.getBoundingClientRect(); return r.top < 1 && r.bottom > window.innerHeight - 1; })() : false;
      if (last && root.current) root.current.classList.toggle("rest", pinned || last.getBoundingClientRect().top < window.innerHeight * 0.55);
      // מעל אזור בהיר (השוק) המד מתהפך לכהה
      if (light && root.current) {
        const m = root.current.getBoundingClientRect();
        const l = light.getBoundingClientRect();
        root.current.classList.toggle("on-light", l.top < m.bottom && l.bottom > m.top);
      }
    };

    const loop = () => {
      if (!running) return;
      bump *= 0.9;
      if (bump < 0.3) bump = 0;
      render();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const now = performance.now();
      const dt = Math.max(16, now - lastT);
      const speed = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt; // px/ms
      lastX = e.clientX; lastY = e.clientY; lastT = now;
      bump = Math.min(30, bump + speed * 3);
    };

    const onVis = () => {
      running = !document.hidden;
      if (running) loop();
      else cancelAnimationFrame(raf);
    };

    render();
    if (reduce) {
      window.addEventListener("scroll", render, { passive: true });
      return () => window.removeEventListener("scroll", render);
    }
    loop();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="meter" ref={root} role="img" aria-label="מד רעש: 96 דציבל">
      <span className="val" aria-hidden="true">
        <span ref={val}>96</span>
        <small className="mono">dB</small>
      </span>
      <span className="bars" ref={bars} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ height: "60%" }} />)}
      </span>
      {/* תווית קבועה: גם מי שגלל מהר מבין מה המספר בפינה */}
      <span className="what">רעש בעמוד</span>
      <span className="hint" ref={hint}>גללו כדי להשתיק ↓</span>
    </div>
  );
}
