"use client";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/lib/content";

type Field = "name" | "email" | "fund";
const LABELS: Record<Field, string> = { name: "שם מלא", email: "אימייל של הקרן", fund: "שם הקרן" };
/** איך השדה נקרא בתוך משפט השגיאה */
const IN_SENTENCE: Record<Field, string> = { name: "את השם המלא", email: "את האימייל של הקרן", fund: "את שם הקרן" };
const REQUIRED: Field[] = ["name", "email"]; // אנג'לים וסקאוטים אין להם קרן
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * טופס בקשת המצגת. משמש גם באזור הסבב וגם במגירה שנפתחת מכל כפתור "לבקש את המצגת".
 * אתר הדגמה: בודק את השדות ועובר לעמוד התודה, בלי לשלוח ובלי לשמור שום דבר.
 */
export default function DeckForm({ title, headingLevel = 3, onDone, className = "" }: { title: string; headingLevel?: 2 | 3; onDone?: () => void; className?: string }) {
  const router = useRouter();
  const uid = useId().replace(/:/g, "");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [busy, setBusy] = useState(false);
  const H = headingLevel === 2 ? "h2" : "h3";

  const check = (f: Field, v: string) => {
    if (!v.trim()) return REQUIRED.includes(f) ? `נשאר למלא ${IN_SENTENCE[f]}` : "";
    if (f === "email" && !v.includes("@")) return "חסר @ באימייל. למשל: dana@fund.vc";
    if (f === "email" && !EMAIL.test(v.trim())) return "חסר משהו אחרי ה-@. למשל: dana@fund.vc";
    return "";
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Partial<Record<Field, string>> = {};
    (Object.keys(LABELS) as Field[]).forEach((f) => {
      const m = check(f, String(fd.get(f) ?? ""));
      if (m) next[f] = m;
    });
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLInputElement | null)?.focus();
      return;
    }
    setBusy(true);
    onDone?.();
    router.push("/thanks");
  };

  const field = (f: Field, type: string, auto: string, placeholder: string) => {
    const id = `${uid}-${f}`;
    return (
      <div className={`field ${errors[f] ? "err" : ""}`}>
        <label htmlFor={id}>
          {LABELS[f]}
          {!REQUIRED.includes(f) && <span className="opt"> (לא חובה)</span>}
        </label>
        <input
          id={id}
          name={f}
          type={type}
          autoComplete={auto}
          placeholder={placeholder}
          dir={type === "email" ? "ltr" : "auto"}
          aria-invalid={errors[f] ? true : undefined}
          aria-required={REQUIRED.includes(f) || undefined}
          aria-describedby={`${id}-h`}
          // השגיאה נעלמת כבר בזמן ההקלדה, כשהערך תקין
          onInput={(e) => errors[f] && !check(f, e.currentTarget.value) && setErrors((o) => ({ ...o, [f]: "" }))}
          onBlur={(e) => errors[f] && setErrors((o) => ({ ...o, [f]: check(f, e.target.value) }))}
        />
        <span className="hint" id={`${id}-h`} aria-live="polite">{errors[f] ?? ""}</span>
      </div>
    );
  };

  return (
    <form className={`form ${className}`} noValidate onSubmit={onSubmit} aria-labelledby={`${uid}-title`}>
      <H id={`${uid}-title`} className="sub" style={{ margin: 0 }}>{title}</H>
      {field("name", "text", "name", "דנה לוי")}
      {field("email", "email", "email", "dana@fund.vc")}
      {field("fund", "text", "organization", "Quiet Capital")}
      <div className="actions">
        <button className="btn" type="submit" disabled={busy} data-cta="deck">
          {busy ? "שולחים…" : "לשלוח לי את המצגת"} <span className="arr" aria-hidden="true">←</span>
        </button>
        <a className="btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("פגישה של 20 דקות")}`}>
          לקבוע פגישה של 20 דקות
        </a>
      </div>
      <p className="fine">אתר הדגמה: הטופס לא שולח ולא שומר שום פרט. באתר אמיתי יגיע מייל אחד עם המצגת, בלי רשימות תפוצה.</p>
    </form>
  );
}
