import { team } from "@/lib/content";
import { Pending } from "@/components/Brand";
import RowDots from "@/components/RowDots";
import Marks from "@/components/Marks";

/** הצוות: שלושה כרטיסים בגבהים שונים, כאילו מרחפים. בריחוף עולים 14 פיקסלים וקו האוויר נדלק. */
export default function Team() {
  return (
    <section className="zone team" id="team" aria-labelledby="team-title">
      <Marks db={3} log="CREW · 3 ENGINEERS · HX PROGRAM" />
      <div className="wrap">
        <div className="zone-label">
          <span className="mono">CREW</span>
          <span>הצוות</span>
          <span className="tag">אנשים בדיוניים · הדגמה</span>
        </div>
        <h2 id="team-title" className="head" style={{ margin: "0 0 var(--s-group)", maxWidth: "14ch" }}>
          שלושה מהנדסים ששנים בנו דברים שמרחפים
        </h2>
        <ul className="cards" id="team-cards" style={{ listStyle: "none", margin: 0 }} data-layout-ok="בטלפון: שורה שגוללים לצד">
          {team.map((p) => (
            <li className="card" key={p.name}>
              <Pending className="photo" what={`דיוקן בדיוני, אותו אור עליון: ${p.name}`} />
              <div>
                <h3>{p.name}</h3>
                <p>
                  <b style={{ color: "var(--foam)" }}>{p.role}.</b> {p.line}
                </p>
              </div>
            </li>
          ))}
        </ul>
        {/* מקומות ריקים ליועצים נראו לא גמורים: יחזרו כשיהיו יועצים אמיתיים */}
        <RowDots target="team-cards" labels={team.map((p) => p.name)} />
      </div>
    </section>
  );
}
