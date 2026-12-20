"use client";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis על השעון של GSAP: שעון אחד לגלילה ול-ScrollTrigger. כבוי למי שביקש פחות תנועה. */
function LenisGsapBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis.destroy();
      return;
    }
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
    };
  }, [lenis]);
  return null;
}

/**
 * נחיתה על עוגן (/#round מעמוד אחר, או קישור ישיר): הדפדפן קופץ לפני שהגלילות הנעוצות (מפת הדרכים, ההמראה)
 * מוסיפות את הגובה שלהן, ולכן נוחת מוקדם מדי. אחרי שהכל נמדד שוב, קופצים לעוגן עוד פעם.
 */
function HashLanding() {
  const lenis = useLenis();
  const path = usePathname();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let cancelled = false;
    // המשתמש כבר התחיל לגלול: לא מושכים אותו בחזרה
    const stop = () => { cancelled = true; };
    const evs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    evs.forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));
    const land = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.refresh();
      if (lenis && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) lenis.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView();
    };
    const t1 = window.setTimeout(land, 120);
    document.fonts?.ready.then(() => window.setTimeout(land, 60));
    const t2 = window.setTimeout(land, 900); // גיבוי: אחרי שכל הסקשנים סיימו לעלות
    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      evs.forEach((ev) => window.removeEventListener(ev, stop));
    };
  }, [path, lenis]);
  return null;
}

/**
 * קפיצה לעוגן לוקחת שנייה אחת, בלי קשר למרחק. עם lerp בלבד, קפיצה של 11 אלף פיקסלים זחלה כמעט 2 שניות.
 */
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, syncTouch: false, autoRaf: false, anchors: { offset: 0, duration: 1, easing: easeInOut } }}>
      <LenisGsapBridge />
      <HashLanding />
      {children}
    </ReactLenis>
  );
}
