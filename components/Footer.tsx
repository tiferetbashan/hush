import Link from "next/link";
import { site } from "@/lib/content";
import { Wordmark } from "@/components/Brand";

/** פוטר: המגירה, ושם המותג חתוך בתחתית (C2). */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="row">
          <div>
            <Wordmark size={34} />
            <p className="demo">{site.demoLine}</p>
          </div>
          <nav aria-label="קישורים">
            <ul>
              <li><Link href="/#round" className="accent-link" data-deck>לבקש את המצגת ←</Link></li>
              <li><Link href="/technology">הטכנולוגיה</Link></li>
              <li><Link href="/accessibility">הצהרת נגישות</Link></li>
              <li><Link href="/privacy">פרטיות</Link></li>
              <li><a href={`mailto:${site.email}`} dir="ltr">{site.email}</a></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="cut" aria-hidden="true">HUSH</div>
    </footer>
  );
}
