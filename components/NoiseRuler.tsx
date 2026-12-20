"use client";
import { useInView } from "@/components/useInView";

/**
 * סרגל הרעש: המקום היחיד באתר שמסביר דציבלים. צלילים מוכרים על ציר אחד, מהמכונית הרועשת ועד HUSH על אפס.
 * במחשב: ציר אופקי עם טריז שמתעבה עם הרעש (הטריז של הקצף). בטלפון: רשימה עם פס לכל צליל.
 * ערכי הייחוס מקובלים ומעוגלים. הערך של HUSH בדיוני, כמו כל נתוני החברה.
 */
const MAX = 140;
const points = [
  { db: 130, t: "מכונית מירוץ", d: "מטר וחצי ממנה" },
  { db: 70, t: "מכונית רגילה", d: "ב-100 קמ״ש" },
  { db: 60, t: "שיחה רגילה", d: "" },
  { db: 30, t: "לחישה", d: "" },
  { db: 10, t: "נשימה", d: "" },
  { db: 0, t: "HUSH", d: "ב-300 קמ״ש, מעל רעש הרקע" },
];

export default function NoiseRuler() {
  // נדלק רק כשהסרגל עצמו נכנס למסך, לא כשהאזור מתחיל
  const [ref, on] = useInView<HTMLDivElement>("0px 0px -20% 0px");
  return (
    <div className={`ruler ${on ? "in" : ""}`} ref={ref}>
      <div className="ruler-head">
        <h3 className="sub" style={{ margin: 0 }}>כמה זה 0 דציבל?</h3>
        <p>רעש נמדד בדציבלים. כל 10 דציבל נוספים נשמעים בערך כפול חזק.</p>
      </div>
      <div className="ruler-scale">
        <svg className="wedge" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
          {/* RTL: האפס בצד ימין, הרעש גדל שמאלה */}
          <polygon points="1000,29 0,0 0,60 1000,31" />
        </svg>
        <ol>
          {points.map((p, i) => {
            const x = (p.db / MAX) * 100;
            return (
              <li
                key={p.db}
                className={`${i % 2 ? "down" : "up"} ${x > 80 ? "end" : ""} ${p.db === 0 ? "us" : ""}`}
                style={{ ["--x" as string]: x, ["--i" as string]: i }}
              >
                <span className="lab">
                  <span className="v">
                    {p.db}
                    <small className="mono"> dB</small>
                  </span>
                  <span className="t">
                    <b>{p.t}</b>
                    {p.d && <> {p.d}</>}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="micro" style={{ margin: 0 }}>ערכי ייחוס מקובלים ומעוגלים. הנתון של HUSH בדיוני.</p>
    </div>
  );
}
