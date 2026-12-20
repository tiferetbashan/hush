"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/lib/content";
import { Wordmark } from "@/components/Brand";

const nav = chapters.filter((c) => c.nav);
/** אזורים שאין להם פרק משלהם (ההמראה, מפת הדרכים, השוק) שייכים לפרק הקרוב, כדי שהסימון בהדר לא ייעלם */
const groupOf = (id: string) => {
  const c = chapters.find((x) => x.id === id);
  return c && "group" in c ? c.group : id;
};

/**
 * ניווט לפי פרקים בדציבלים (port-ChapterNav).
 * בטלפון: ההדר מציג כפתור עם הפרק הנוכחי, ולחיצה עליו פותחת את כל הפרקים.
 */
export default function Header() {
  const path = usePathname();
  const home = path === "/";
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!home) return () => window.removeEventListener("scroll", onScroll);
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [home]);

  // התפריט בטלפון נסגר ב-Esc ובלחיצה מחוץ לו
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !navRef.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [open]);

  const link = (id: string) => (home ? `#${id}` : `/#${id}`);

  // אחרי הקפיצה, הפוקוס עובר לכותרת האזור: מי שמנווט במקלדת ממשיך משם ולא מההדר
  const focusAfterJump = (id: string) => {
    window.setTimeout(() => {
      const h = document.getElementById(id)?.querySelector<HTMLElement>("h1, h2");
      if (!h) return;
      if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
      h.focus({ preventScroll: true });
    }, home ? 1100 : 1600);
  };
  const current = home ? nav.find((c) => c.id === groupOf(active)) : undefined;

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <Wordmark size={30} />
      <nav aria-label="פרקים" ref={navRef} className={open ? "open" : ""}>
        <button
          type="button"
          className="chapters-toggle"
          aria-expanded={open}
          aria-controls="chapter-list"
          onClick={() => setOpen((o) => !o)}
        >
          {current ? (
            <>
              <b className="mono">{current.db}</b>
              <span>{current.label}</span>
            </>
          ) : (
            <span>פרקים</span>
          )}
          <span className="chev" aria-hidden="true" />
          <span className="sr-only">, לכל הפרקים</span>
        </button>
        <ul className="chapters" id="chapter-list">
          {nav.map((c) => (
            <li key={c.id}>
              <Link
                href={link(c.id)}
                aria-current={current?.id === c.id ? "true" : undefined}
                aria-label={`${c.label}, ${c.db} דציבל`}
                onClick={() => { setOpen(false); focusAfterJump(c.id); }}
              >
                <b className="mono">{c.db}</b>
                <span>{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link className="btn sm" href={link("round")} data-cta="header" data-deck>
        <span className="hide-xs">לבקש את המצגת</span>
        <span className="show-xs">מצגת</span>
        <span className="arr" aria-hidden="true">←</span>
      </Link>
    </header>
  );
}
