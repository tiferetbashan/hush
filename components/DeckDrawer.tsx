"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import DeckForm from "@/components/DeckForm";

/**
 * מגירת המצגת: כל קישור עם data-deck ("לבקש את המצגת") פותח את הטופס במקום שבו המשקיע נמצא,
 * במקום לגלול 11 מסכים עד אזור הסבב. בלי JS הקישור ממשיך לעבוד כרגיל (#round).
 * <dialog> עם showModal: מלכודת פוקוס, Esc סוגר, והדף מאחור לא נגיש.
 */
export default function DeckDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const path = usePathname();
  const [mounted, setMounted] = useState(0); // מאפס את הטופס בכל פתיחה

  const close = useCallback(() => {
    if (ref.current?.open) ref.current.close();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[data-deck]");
      if (!a || !ref.current) return;
      // לפני Next Link ולפני Lenis: לא לנווט ולא לגלול
      e.preventDefault();
      e.stopPropagation();
      setMounted((n) => n + 1);
      ref.current.showModal();
      // ישר לשדה הראשון (אחרי שהטופס החדש עלה)
      requestAnimationFrame(() => ref.current?.querySelector<HTMLInputElement>("input")?.focus());
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  // הגלילה של הדף נעצרת כשהמגירה פתוחה
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const obs = new MutationObserver(() => (d.open ? lenis?.stop() : lenis?.start()));
    obs.observe(d, { attributes: true, attributeFilter: ["open"] });
    return () => obs.disconnect();
  }, [lenis]);

  // מעבר עמוד (למשל לעמוד התודה) סוגר את המגירה
  useEffect(() => {
    close();
  }, [path, close]);

  return (
    <dialog
      ref={ref}
      className="deck"
      aria-labelledby="deck-title"
      data-lenis-prevent
      data-layout-ok="מגירה שנגללת בתוכה: מה שמתחת לקיפול נגיש בגלילה"
      onClick={(e) => e.target === e.currentTarget && close()} // לחיצה על הרקע
    >
      <div className="deck-in">
        <div className="deck-top">
          <div className="kicker">
            <span className="mono">SEED · $12M</span>
            <span>סבב בדיוני · הדגמה</span>
          </div>
          <button type="button" className="deck-x" onClick={close} aria-label="סגירה">
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <h2 id="deck-title" className="head" style={{ margin: "8px 0 0" }}>המצגת, למייל שלכם</h2>
        <p className="deck-lede">המצגת המלאה, הנייר הטכני ונתוני המסלול. מייל אחד, בלי רשימות תפוצה.</p>
        <DeckForm key={mounted} title="הפרטים שלכם" className="in-drawer" onDone={close} />
      </div>
    </dialog>
  );
}
