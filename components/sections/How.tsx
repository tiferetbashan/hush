"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { how } from "@/lib/content";
import Photo from "@/components/Photo";
import underbody from "@/assets/img/underbody.webp";
import Marks from "@/components/Marks";

/**
 * איך זה עובד: נסורת ברזל סביב הגחון (rb-MagnetLines, מוסב). שני קטבים מתחת לגחון יוצרים את השדה,
 * והסמן הוא מגנט שלישי שהנסורת נמשכת אליו. נעצר מחוץ למסך, וב-reduced-motion מצויר פעם אחת.
 */
export default function How() {
  const stage = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current!;
    const box = stage.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1;
    let pts: { x: number; y: number }[] = [];
    const mouse = { x: -9999, y: -9999, s: 0 };
    let target = { x: -9999, y: -9999, s: 0 };
    let visible = false;
    let raf = 0;
    let scrollShift = 0;

    const seed = () => {
      let s = 11;
      const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      const step = w < 600 ? 14 : 18;
      pts = [];
      for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) pts.push({ x: x + (rnd() - 0.5) * 6, y: y + (rnd() - 0.5) * 6 });
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const span = Math.min(w * 0.22, 260);
      const N = { x: cx + span + scrollShift, y: cy + 4 };
      const S = { x: cx - span + scrollShift, y: cy + 4 };
      ctx.lineCap = "round";
      for (const p of pts) {
        let ex = 0, ey = 0;
        const add = (q: { x: number; y: number }, k: number) => {
          const dx = p.x - q.x, dy = p.y - q.y;
          const r = Math.max(Math.hypot(dx, dy), 18);
          ex += (k * dx) / (r * r * r); ey += (k * dy) / (r * r * r);
        };
        add(N, 1); add(S, -1);
        if (mouse.s > 0.01) add(mouse, -2.2 * mouse.s);
        const m = Math.hypot(ex, ey);
        if (!m) continue;
        const len = 5;
        const ux = (ex / m) * len, uy = (ey / m) * len;
        const a = Math.min(0.85, Math.max(0.07, m * 9000));
        const near = mouse.s > 0.01 && Math.hypot(p.x - mouse.x, p.y - mouse.y) < 120;
        ctx.strokeStyle = near ? `rgba(242,194,48,${Math.min(1, a + 0.25)})` : `rgba(235,231,220,${a})`;
        ctx.lineWidth = near ? 1.3 : 1;
        ctx.beginPath();
        ctx.moveTo(p.x - ux, p.y - uy);
        ctx.lineTo(p.x + ux, p.y + uy);
        ctx.stroke();
      }
    };

    // בטלפון ובטאבלט אין עכבר: המגנט מסתובב לבד סביב הגחון, ונגיעה מזיזה אותו לאצבע לרגע
    const touchOnly = !window.matchMedia("(hover: hover)").matches;
    let held = 0;
    let t0 = performance.now();
    const orbit = (now: number) => {
      const t = (now - t0) / 1000;
      target = { x: w / 2 + Math.cos(t * 0.7) * w * 0.32, y: h / 2 + Math.sin(t * 1.1) * h * 0.3, s: 1 };
    };

    const loop = () => {
      if (!visible) return;
      const now = performance.now();
      if (touchOnly && now > held) orbit(now);
      mouse.x += (target.x - mouse.x) * 0.18;
      mouse.y += (target.y - mouse.y) * 0.18;
      mouse.s += (target.s - mouse.s) * 0.12;
      const r = box.getBoundingClientRect();
      scrollShift = ((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight) * -60;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target = { x: e.clientX - r.left, y: e.clientY - r.top, s: 1 };
      if (mouse.x < -999) { mouse.x = target.x; mouse.y = target.y; }
    };
    const onLeave = (e: PointerEvent) => { if (e.pointerType === "mouse") target.s = 0; };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      onMove(e);
      held = performance.now() + 2500; // האצבע מחזיקה את המגנט 2.5 שניות, ואז הוא חוזר להסתובב
      t0 = performance.now();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduce) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) loop();
    });
    io.observe(box);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    return () => {
      box.removeEventListener("pointerdown", onDown);
      ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const pos = [
    { top: "9%", right: "5%" },
    { top: "9%", left: "5%" },
    { bottom: "9%", right: "30%" },
  ];
  const dots = [
    { bottom: "-22px", left: "20px" },
    { bottom: "-22px", right: "20px" },
    { top: "-22px", left: "50%" },
  ];

  return (
    <section className="zone how" id="how" aria-labelledby="how-title">
      <Marks db={60} log="FIELD MAP · 48 MAGNETS · 2,000 Hz LOOP" />
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">FIELD</span>
          <span>הטכנולוגיה</span>
        </div>
        <div className="top">
          <h2 id="how-title" className="giant">
            <span className="accent">14 מ״מ</span> של אוויר
          </h2>
          <p>{how.text}</p>
        </div>
        <div className="stage" ref={stage}>
          <canvas ref={cv} aria-hidden="true" />
          <Photo className="underbody" src={underbody} alt="תקריב של גחון המכונית: שלוש שורות מגנטים באור צהוב" sizes="(max-width: 900px) 70vw, 46vw" position="50% 60%" />
          {how.notes.map((n, i) => (
            <div key={n.t} className="note" style={pos[i]}>
              <span className="dot" aria-hidden="true" style={dots[i]} />
              <b>{n.t}</b>
              <span>{n.d}</span>
            </div>
          ))}
          <span className="hint">{how.hint}</span>
          <span className="hint-touch" aria-hidden="true">געו בנסורת: האצבע היא המגנט</span>
        </div>
        <div className="more">
          <span className="micro">כל הנתונים בדיוניים.</span>
          <Link className="btn ghost" href="/technology">
            לכל הטכנולוגיה <span className="arr" aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
