import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "העמוד לא נמצא" };

export default function NotFound() {
  return (
    <>
      <main id="main" className="simple">
        <div className="kicker"><span className="mono">404</span><span>העמוד לא נמצא</span></div>
        <h1 className="giant" style={{ margin: "16px 0 0" }}>שקט מדי כאן</h1>
        <p>העמוד הזה לא קיים, אבל המכונית כן.</p>
        <div><Link className="btn" href="/">חזרה לסיפור <span className="arr" aria-hidden="true">←</span></Link></div>
      </main>
      <Footer />
    </>
  );
}
