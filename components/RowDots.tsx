"use client";
import { useEffect, useState } from "react";

/**
 * נקודות לשורה שגוללים לצד (הצוות בטלפון): מראות כמה כרטיסים יש ואיזה מוצג, ולחיצה קופצת לכרטיס.
 * מחוברות לרשימה לפי id. בלי JS השורה עדיין נגללת כרגיל.
 */
export default function RowDots({ target, labels }: { target: string; labels: string[] }) {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;
    const items = Array.from(row.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v) setCur(items.indexOf(v.target as HTMLElement));
      },
      { root: row, threshold: [0.6] }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [target]);

  const go = (i: number) => {
    const el = document.getElementById(target)?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <div className="dots" role="group" aria-label="מעבר בין הכרטיסים">
      {labels.map((l, i) => (
        <button key={l} type="button" aria-label={l} aria-current={cur === i ? "true" : undefined} onClick={() => go(i)} />
      ))}
    </div>
  );
}
