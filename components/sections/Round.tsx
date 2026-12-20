"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { round, site } from "@/lib/content";
import { Pending } from "@/components/Brand";

type Field = "name" | "email" | "fund";
const LABELS: Record<Field, string> = { name: "שם מלא", email: "אימייל של הקרן", fund: "שם הקרן" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * הסבב: CTA ענק כטיפוגרפיה וטופס של 3 שדות. אתר הדגמה: הטופס בודק את השדות ועובר לעמוד התודה,
 * בלי לשלוח ובלי לשמור שום דבר. כתוב את זה ליד הכפתור.
 */
export default function Round() {
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [busy, setBusy] = useState(false);

  const check = (f: Field, v: string) => {
    if (!v.trim()) return `נשאר למלא את ${LABELS[f]}`;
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
    router.push("/thanks");
  };

  const field = (f: Field, type: string, auto: string, placeholder: string) => (
    <div className={`field ${errors[f] ? "err" : ""}`}>
      <label htmlFor={`f-${f}`}>{LABELS[f]}</label>
      <input
        id={`f-${f}`}
        name={f}
        type={type}
        autoComplete={auto}
        placeholder={placeholder}
        dir={type === "email" ? "ltr" : "auto"}
        aria-invalid={errors[f] ? true : undefined}
        aria-describedby={`h-${f}`}
        onBlur={(e) => errors[f] && setErrors((o) => ({ ...o, [f]: check(f, e.target.value) }))}
      />
      <span className="hint" id={`h-${f}`} aria-live="polite">{errors[f] ?? ""}</span>
    </div>
  );

  return (
    <section className="zone round" id="round" aria-labelledby="round-title">
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">0 dB</span>
          <span>הסבב</span>
        </div>
        <div className="grid">
          <div>
            <h2 id="round-title" className="amount">
              <span className="sr-only">סבב Seed של </span>
              12 מיליון <em>$</em>
            </h2>
            <p className="lede">{round.lede}</p>
            <div className="funds">
              {round.funds.map((f) => (
                <div className="fund" key={f.t}>
                  <div className="row">
                    <span>{f.t}</span>
                    <span className="mono">{f.v}%</span>
                  </div>
                  <div className="bar"><i style={{ ["--v" as string]: `${f.v}%` }} /></div>
                </div>
              ))}
            </div>
            <span className="tag" style={{ marginTop: 18 }}>סבב בדיוני · הדגמה</span>
            <Pending className="visual" what="אב-טיפוס 2 בחדר אל-הד, מבט מלפנים, אור צהוב מתחת לגחון" />
          </div>

          <form className="form" noValidate onSubmit={onSubmit} aria-labelledby="form-title">
            <h3 id="form-title" className="sub" style={{ margin: 0 }}>לקבל את המצגת למייל</h3>
            {field("name", "text", "name", "דנה לוי")}
            {field("email", "email", "email", "dana@fund.vc")}
            {field("fund", "text", "organization", "Quiet Capital")}
            <div className="actions">
              <button className="btn" type="submit" disabled={busy} data-cta="round">
                {busy ? "שולחים…" : "לשלוח לי את המצגת"} <span className="arr" aria-hidden="true">←</span>
              </button>
              <a className="btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("פגישה של 20 דקות")}`}>
                לקבוע פגישה של 20 דקות
              </a>
            </div>
            <p className="fine">אתר הדגמה: הטופס לא שולח ולא שומר שום פרט. באתר אמיתי יגיע מייל אחד עם המצגת, בלי רשימות תפוצה.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
