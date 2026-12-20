"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/lib/content";
import { Wordmark } from "@/components/Brand";

/** ניווט לפי פרקים בדציבלים (port-ChapterNav). בטלפון: רק המספרים, גלולים לצד. */
export default function Header() {
  const path = usePathname();
  const home = path === "/";
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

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

  const link = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <Wordmark size={30} />
      <nav aria-label="פרקים">
        <ul className="chapters">
          {chapters.filter((c) => c.nav).map((c) => (
            <li key={c.id}>
              <Link href={link(c.id)} aria-current={home && active === c.id ? "true" : undefined} aria-label={`${c.label}, ${c.db} דציבל`}>
                <b className="mono">{c.db}</b>
                <span>{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link className="btn sm" href={link("round")} data-cta="header">
        <span className="hide-xs">לבקש את המצגת</span>
        <span className="show-xs">מצגת</span>
        <span className="arr" aria-hidden="true">←</span>
      </Link>
    </header>
  );
}
