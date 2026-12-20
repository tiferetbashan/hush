import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "הצהרת נגישות", alternates: { canonical: "/accessibility" } };

export default function Accessibility() {
  return (
    <>
      <main id="main" className="prose">
        <h1>הצהרת נגישות</h1>
        <p>זהו אתר הדגמה של חברה בדיונית. בנינו אותו כך שיעמוד בדרישות WCAG 2.1 ברמה AA ככל האפשר.</p>
        <h2>מה עשינו</h2>
        <ul>
          <li>קישור &quot;דלגו לתוכן&quot; בראש כל עמוד, וניווט מלא במקלדת עם פוקוס נראה.</li>
          <li>ניגודיות של 4.5:1 לפחות לכל טקסט רגיל.</li>
          <li>מי שביקש במערכת ההפעלה פחות תנועה מקבל אתר בלי אנימציות, בלי לואודר ובלי גלילה נעוצה.</li>
          <li>לכל תמונה ולכל אלמנט ויזואלי יש תיאור, או שהוא מסומן כקישוטי.</li>
          <li>שדות הטופס עם תוויות גלויות, והודעות שגיאה שאומרות מה לתקן.</li>
        </ul>
        <h2>נתקלתם בבעיה?</h2>
        <p>כתבו לנו: <span dir="ltr">{site.email}</span> (כתובת הדגמה).</p>
      </main>
      <Footer />
    </>
  );
}
