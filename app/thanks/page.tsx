import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MeetButton from "@/components/MeetButton";
import { CarSvg } from "@/components/Brand";

export const metadata: Metadata = { title: "קיבלנו את הבקשה", alternates: { canonical: "/thanks" } };

export default function Thanks() {
  return (
    <>
      <main id="main" className="simple split">
        <div>
          <div className="kicker"><span className="mono">0 dB</span><span>אתר הדגמה</span></div>
          <h1 className="giant" style={{ margin: "16px 0 0", fontSize: "min(30vw, 40svh)" }}>
            0<span className="accent mono" style={{ fontSize: "0.12em", marginInlineStart: 10 }}>dB</span>
          </h1>
          {/* לא מבטיחים מייל שלא יגיע: באתר הדגמה אומרים את זה כבר במשפט הראשי */}
          <p>הבקשה התקבלה. באתר אמיתי המצגת הייתה עכשיו בדרך למייל שלכם.</p>
          <p className="micro" style={{ fontSize: 14 }}>זה אתר הדגמה של חברה בדיונית: שום מייל לא נשלח ושום פרט לא נשמר.</p>
          <div className="actions">
            <MeetButton label="לקבוע פגישה של 20 דקות" className="btn" />
            <Link className="btn ghost" href="/technology">בינתיים: איך היא מרחפת</Link>
          </div>
        </div>
        {/* המכונית חונה: על המסלול, קו האוויר כבוי */}
        <figure className="parked" aria-hidden="true">
          <div className="parked-car"><CarSvg air={false} label={false} /></div>
          <div className="parked-track" />
          <figcaption className="mono">0.00 m · 0 dB · PARKED</figcaption>
        </figure>
      </main>
      <Footer />
    </>
  );
}
