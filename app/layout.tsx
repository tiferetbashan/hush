import type { Metadata, Viewport } from "next";
import { Karantina, Assistant, IBM_Plex_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import DeckDrawer from "@/components/DeckDrawer";
import { site } from "@/lib/content";
import "./globals.css";

const karantina = Karantina({ weight: "700", subsets: ["hebrew", "latin"], variable: "--font-karantina", display: "swap" });
const assistant = Assistant({ weight: ["400", "700"], subsets: ["hebrew", "latin"], variable: "--font-assistant", display: "swap" });
const plexMono = IBM_Plex_Mono({ weight: "500", subsets: ["latin"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "HUSH · מכונית מירוץ על ריחוף מגנטי | סבב Seed", template: "%s | HUSH" },
  description: "מכונית מירוץ שמרחפת 14 מ״מ מעל המסלול, טסה עד 3 מטר באוויר ולא משמיעה רעש. אתר הדגמה של סטארטאפ בדיוני.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "HUSH",
    title: "HUSH · מכונית מירוץ שמרחפת על שדה מגנטי",
    description: "מכונית מירוץ על ריחוף מגנטי. אתר הדגמה, כל הנתונים בדיוניים.",
  },
  // חברה בדיונית: לא מבקשים ממנועי חיפוש לאנדקס אותה כאילו היא אמיתית
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e1a2b", colorScheme: "dark" };

// מסמן שיש JS לפני הציור הראשון, וזוכר אם הלואודר כבר הוצג בביקור הזה.
// מי שמגיע עם עוגן (קישור ישיר לטופס, למשל) לא מחכה ללואודר.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('hush.seen')||location.hash){d.classList.add('seen');}else if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.style.setProperty('--enter-delay','1.1s');}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${karantina.variable} ${assistant.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* doctor-ok: security.inner-html - מחרוזת קבועה שכתבנו, בלי שום קלט מבחוץ */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">דלגו לתוכן</a>
        <Loader />
        <SmoothScroll>
          <Header />
          {children}
          <DeckDrawer />
        </SmoothScroll>
      </body>
    </html>
  );
}
