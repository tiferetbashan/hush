import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "העמוד לא נמצא" };

export default function NotFound() {
  return (
    <>
      <main id="main" className="simple split">
        <div>
          <div className="kicker"><span className="mono">404</span><span>העמוד לא נמצא</span></div>
          <h1 className="giant" style={{ margin: "16px 0 0" }}>שקט מדי כאן</h1>
          <p>העמוד הזה לא קיים, אבל המכונית כן.</p>
          <div className="actions">
            <Link className="btn" href="/">חזרה לסיפור <span className="arr" aria-hidden="true">←</span></Link>
            <Link className="btn ghost" href="/technology">איך היא מרחפת</Link>
            <Link className="btn ghost" href="/#round" data-deck>לבקש את המצגת</Link>
          </div>
        </div>
        {/* מסלול ריק: קו האוויר עדיין מרחף, אבל אין מעליו מכונית */}
        <figure className="parked empty" aria-hidden="true">
          <div className="ghost-air" />
          <div className="parked-track" />
          <figcaption className="mono">404 · NO CAR ON TRACK</figcaption>
        </figure>
      </main>
      <Footer />
    </>
  );
}
