import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { CarSvg } from "@/components/Brand";
import Photo from "@/components/Photo";
import underbody from "@/assets/img/underbody.webp";
import Stamp from "@/components/Stamp";
import Marks from "@/components/Marks";
import MeetButton from "@/components/MeetButton";

export const metadata: Metadata = {
  title: "איך HUSH מרחפת · הטכנולוגיה",
  description: "מערכי מגנטים, מחשב בקרה ושכבת אלומיניום במסלול: איך מכונית מירוץ מרחפת 14 מ״מ ועולה עד 3 מטר. אתר הדגמה.",
  alternates: { canonical: "/technology" },
};

const systems = [
  { n: "01", t: "מערכי מגנטים", d: "48 מגנטים קבועים בגחון. כשהם נעים מעל שכבת האלומיניום שבמסלול, נוצרים בה זרמים, והשדה שלהם דוחף את המכונית למעלה. ככל שהיא מהירה יותר, הדחיפה חזקה יותר." },
  { n: "02", t: "מחשב בקרה", d: "מודד את הגובה 2,000 פעמים בשנייה ומתקן אותו עם סלילים חשמליים, כך שהמרווח נשאר 14 מ״מ גם בפנייה של 4G." },
  { n: "03", t: "אנרגיה", d: "סוללה של 45 דקות מירוץ. בבלימה האנרגיה חוזרת לסוללה דרך אותו שדה." },
];

const compare = [
  ["רעש", "130 dB", "110 dB", "0 dB מעל הרקע"],
  ["חיכוך עם הכביש", "גבוה", "אין", "אין"],
  ["יציבות בפנייה", "גבוהה", "נמוכה", "גבוהה"],
  ["תחזוקה בעונה", "1,800 צמיגים", "מנועים ולהבים", "מגנטים קבועים"],
];

const patents = [
  { t: "מערך מגנטים בשלוש שורות", d: "שמייצב את המכונית גם בצד." },
  { t: "בקרת גובה", d: "שמתקנת 2,000 פעמים בשנייה." },
  { t: "רמפה מגנטית", d: "שמעלה את המכונית עד 3 מטר ומורידה אותה בשליטה." },
];

const faq = [
  { q: "באיזה גובה היא יכולה לטוס?", a: "14 מ״מ על מסלול רגיל, ועד 3 מטר מעל קטעי רמפה מגנטית." },
  { q: "מה היא שוקלת?", a: "1,100 ק״ג, כולל הסוללה." },
  { q: "אפשר לנסוע איתה על כביש רגיל?", a: "לא. היא צריכה מסלול עם שכבת אלומיניום. זה בדיוק השוק של המסלולים שלנו." },
  { q: "מתי יהיה מסלול ציבורי?", a: "הליגה הראשונה מתוכננת ל-2030." },
];

export default function Technology() {
  return (
    <>
      <main id="main" className="tech">
        <section className="tech-hero" aria-labelledby="tech-title">
          <div>
            <div className="kicker">
              <span className="mono">TECHNOLOGY</span>
              <span>נתונים בדיוניים</span>
            </div>
            <h1 id="tech-title" className="giant" style={{ margin: "14px 0 18px" }}>איך מכונית מירוץ מרחפת</h1>
            <p className="sub" style={{ margin: 0, maxWidth: "26ch", color: "var(--foam-70)" }}>שלוש מערכות עובדות יחד, ואף אחת מהן לא נוגעת בכביש.</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
              <Link className="btn" href="/#round" data-cta="tech-hero" data-deck>
                לבקש את המצגת <span className="arr" aria-hidden="true">←</span>
              </Link>
              <span className="micro" style={{ alignSelf: "center" }}>הנייר הטכני (PDF) נשלח יחד עם המצגת.</span>
            </div>
          </div>
          <Photo className="tech-visual" src={underbody} alt="תקריב של גחון המכונית: שלוש שורות מגנטים באור צהוב" sizes="(max-width: 900px) 100vw, 45vw" />
        </section>

        {/* תוכן עניינים: העמוד ארוך, וכל משקיע מחפש משהו אחר */}
        <nav className="toc" aria-label="בעמוד הזה">
          <ul>
            <li><a href="#systems"><b className="mono">01</b>המערכות</a></li>
            <li><a href="#compare"><b className="mono">02</b>השוואה</a></li>
            <li><a href="#safety"><b className="mono">03</b><span className="hide-xs">פטנטים ו</span>בטיחות</a></li>
            <li><a href="#faq"><b className="mono">04</b>שאלות</a></li>
          </ul>
        </nav>

        <section className="zone wrap" id="systems" aria-labelledby="sys-title">
          <div className="zone-label"><span className="mono">3 SYSTEMS</span><span>שלוש המערכות</span></div>
          <h2 id="sys-title" className="head" style={{ margin: "0 0 var(--s-group)" }}>אף אחת לא נוגעת בכביש</h2>
          <ol className="systems">
            {systems.map((s) => (
              <li key={s.n}>
                <span className="mono accent">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="tech-car" aria-hidden="true"><CarSvg field /></div>
        </section>

        <section className="zone tech-compare" id="compare" aria-labelledby="cmp-title">
          <Marks db={60} log="BENCH · WHEELS / ROTORS / FIELD · DEMO DATA" />
          <div className="wrap">
            <div className="zone-label"><span className="mono">VS</span><span>השוואה</span></div>
            <h2 id="cmp-title" className="head" style={{ margin: "0 0 var(--s-group)" }}>גלגלים, כנפיים, או שדה</h2>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="טבלת השוואה">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">מדד</span></th>
                    <th scope="col">גלגלים</th>
                    <th scope="col">כנפיים ופרופלורים</th>
                    <th scope="col" className="us">HUSH</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td className="us">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="micro" style={{ marginTop: 12 }}>כל הנתונים בדיוניים.</p>
          </div>
        </section>

        <section className="zone wrap tech-two" id="safety" aria-label="פטנטים ובטיחות">
          <div>
            <div className="zone-label"><span className="mono">3 PENDING</span><span>פטנטים</span><span className="tag">בדיוני</span></div>
            <div className="patent-stamps" aria-hidden="true">
              {patents.map((p, i) => (
                <Stamp
                  key={p.t}
                  text={`${p.t} · PATENT PENDING · `}
                  center={<span className="shout" style={{ fontSize: 44, lineHeight: 1 }}>{`0${i + 1}`}</span>}
                  size={150}
                  rotate={[-9, 6, -3][i]}
                  color={i === 1 ? "var(--signal)" : "var(--foam-70)"}
                  fontSize={12}
                />
              ))}
            </div>
            <ol className="patents">
              {patents.map((p) => (
                <li key={p.t}><b>{p.t}</b> {p.d}</li>
              ))}
            </ol>
          </div>
          <div>
            <div className="zone-label"><span className="mono">FAILSAFE</span><span>בטיחות</span></div>
            <h2 className="sub" style={{ margin: "0 0 12px" }}>מה קורה אם החשמל נופל?</h2>
            <p style={{ margin: 0, color: "var(--foam-70)" }}>המגנטים קבועים, ולכן הריחוף לא נעלם עם החשמל. המכונית מאטה בהדרגה, ומתחת ל-40 קמ״ש יורדים גלגלי חירום תוך 0.2 שניות.</p>
            {/* שלושה מצבים של אותה מכונית: מרחפת, הגלגלים יורדים, עומדת. קו האוויר נכבה בדרך */}
            <ol className="steps">
              {[
                { t: "מאטה בשדה", lift: 10, air: 1 },
                { t: "גלגלים יורדים", lift: 4, air: 0.35 },
                { t: "עוצרת על המסלול", lift: 0, air: 0 },
              ].map((s, i) => (
                <li key={s.t}>
                  <span className="mono">{i + 1}</span>
                  <span className="step-t">{s.t}</span>
                  <span className="step-car" aria-hidden="true" style={{ ["--lift" as string]: `${-s.lift}px`, ["--air" as string]: s.air }}>
                    <CarSvg label={false} air={s.air > 0} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="zone wrap" id="faq" aria-labelledby="faq-title">
          <div className="zone-label"><span className="mono">FAQ</span><span>שאלות טכניות</span><span className="tag">תשובות בדיוניות</span></div>
          <h2 id="faq-title" className="sr-only">שאלות טכניות</h2>
          <dl className="faq">
            {faq.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="zone wrap tech-cta" aria-labelledby="cta-title">
          <h2 id="cta-title" className="giant" style={{ margin: 0 }}>ראיתם מספיק?</h2>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn" href="/#round" data-cta="tech" data-deck>לבקש את המצגת <span className="arr" aria-hidden="true">←</span></Link>
            <MeetButton />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
