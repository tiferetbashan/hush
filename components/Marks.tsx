/**
 * הקישוטים של חדר הניסויים, שלושה ביחד, כדי שיישבו תמיד באותם מקומות:
 * 1. סימני שרטוט בארבע הפינות של האזור, כמו בגיליון תכנון.
 * 2. גל קול בראש האזור, שנרגע מאזור לאזור לפי הדציבלים (96 קופצני, 0 קו ישר).
 * 3. שורת יומן ניסוי בפינה התחתונה. בדיונית, כמו כל הנתונים באתר.
 * הכל בצבע הטקסט של האזור (currentColor), ולכן עובד גם באזור הבהיר. דקורטיבי בלבד: aria-hidden.
 */

const BARS = 64;

/** גובה עמודות קבוע לכל רמה (בלי אקראיות, אותה צורה בשרת ובדפדפן) */
function bars(db: number) {
  let s = 7 + Math.round(db);
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const amp = (db / 96) * 24;
  return Array.from({ length: BARS }, (_, i) => {
    const env = Math.sin((Math.PI * (i + 0.5)) / BARS); // חזק באמצע, נרגע בקצוות
    // מעוגל לעשירית: אחרת השרת והדפדפן מעגלים אחרת בספרה ה-16, ו-React מתלונן על אי-התאמה
    return Math.round(Math.max(1.5, amp * env * (0.35 + 0.65 * rnd())) * 10) / 10;
  });
}

export default function Marks({ db, log }: { db: number; log: string }) {
  const hs = bars(db);
  return (
    <div className="marks" aria-hidden="true">
      <i className="reg tl" />
      <i className="reg tr" />
      <i className="reg bl" />
      <i className="reg br" />
      <svg className="wave" viewBox="0 0 640 28" preserveAspectRatio="none">
        {db === 0 ? (
          <rect x="0" y="13.25" width="640" height="1.5" fill="currentColor" />
        ) : (
          hs.map((h, i) => <rect key={i} x={i * 10 + 4} y={Math.round((14 - h / 2) * 100) / 100} width="2" height={h} rx="1" fill="currentColor" />)
        )}
      </svg>
      <span className="log mono" dir="ltr">{log}</span>
    </div>
  );
}
