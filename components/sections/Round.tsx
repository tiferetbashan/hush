import { round } from "@/lib/content";
import Photo from "@/components/Photo";
import proto from "@/assets/img/round.webp";
import DeckForm from "@/components/DeckForm";
import Marks from "@/components/Marks";

/** הסבב: CTA ענק כטיפוגרפיה, ולצידו טופס בקשת המצגת. */
export default function Round() {
  return (
    <section className="zone round" id="round" aria-labelledby="round-title">
      <Marks db={0} log="SEED · 2027 · END OF TEST" />
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">SEED</span>
          <span>הסבב</span>
        </div>
        <div className="grid">
          <div>
            <h2 id="round-title" className="amount">
              <span className="sr-only">סבב Seed של </span>
              12 מיליון <em>$</em>
            </h2>
            <p className="lede">{round.lede}</p>
            <div className="funds">
              {round.funds.map((f) => (
                <div className="fund" key={f.t}>
                  <div className="row">
                    <span>{f.t}</span>
                    <span className="mono">{f.v}%</span>
                  </div>
                  <div className="bar"><i style={{ ["--v" as string]: `${f.v}%` }} /></div>
                </div>
              ))}
            </div>
            <span className="tag" style={{ marginTop: 18 }}>סבב בדיוני · הדגמה</span>
            <Photo className="visual" src={proto} alt="הדמיה של אב-טיפוס 2 מרחף בחדר אל-הד, מבט מלפנים, אור צהוב מתחת לגחון" sizes="(max-width: 900px) 100vw, 46vw" position="50% 62%" />
          </div>
          <DeckForm title="לקבל את המצגת למייל" />
        </div>
      </div>
    </section>
  );
}
