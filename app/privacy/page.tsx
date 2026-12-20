import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "פרטיות", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <>
      <main id="main" className="prose">
        <h1>פרטיות</h1>
        <p>HUSH היא חברה בדיונית, וזהו אתר הדגמה.</p>
        <h2>מה נאסף</h2>
        <p>שום דבר. הטופס באתר בודק את השדות ועובר לעמוד התודה, בלי לשלוח ובלי לשמור פרטים. אין באתר כלי מדידה, פיקסלים או עוגיות של צד שלישי.</p>
        <h2>מה נשמר בדפדפן</h2>
        <p>סימון אחד ב-sessionStorage, כדי שהלואודר יוצג רק פעם אחת בביקור. הוא נמחק כשסוגרים את הלשונית.</p>
        <h2>יצירת קשר</h2>
        <p dir="ltr" style={{ textAlign: "right" }}>{site.email}</p>
      </main>
      <Footer />
    </>
  );
}
