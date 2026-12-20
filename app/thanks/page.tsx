import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { CarSvg } from "@/components/Brand";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "המצגת בדרך", alternates: { canonical: "/thanks" } };

export default function Thanks() {
  return (
    <>
      <main id="main" className="simple split">
        <div>
          <div className="kicker"><span className="mono">0 dB</span><span>אתר הדגמה</span></div>
          <h1 className="giant" style={{ margin: "16px 0 0", fontSize: "min(30vw, 40svh)" }}>
            0<span className="accent mono" style={{ fontSize: "0.12em", marginInlineStart: 10 }}>dB</span>
          </h1>
          <p>המצגת בדרך למייל. נחזור אליכם תוך יומיים.</p>
          <p className="micro" style={{ fontSize: 14 }}>זה אתר הדגמה, ולכן בפועל לא נשלח שום מייל.</p>
          <div className="actions">
            <a className="btn" href={`mailto:${site.email}`}>לקבוע פגישה עכשיו <span className="arr" aria-hidden="true">←</span></a>
            <Link className="btn ghost" href="/">חזרה לסיפור</Link>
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
