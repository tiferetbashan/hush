import Hero from "@/components/sections/Hero";
import Noise from "@/components/sections/Noise";
import How from "@/components/sections/How";
import Moment from "@/components/sections/Moment";
import Numbers from "@/components/sections/Numbers";
import Roadmap from "@/components/sections/Roadmap";
import Market from "@/components/sections/Market";
import Team from "@/components/sections/Team";
import Round from "@/components/sections/Round";
import Footer from "@/components/Footer";
import SilenceMeter from "@/components/SilenceMeter";

import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HUSH",
  url: site.url,
  email: site.email,
  description: "סטארטאפ בדיוני (אתר הדגמה) של מכונית מירוץ על ריחוף מגנטי.",
};

export default function Home() {
  return (
    <>
      {/* doctor-ok: security.inner-html - JSON.stringify של קבועים מ-content.ts, בלי קלט מבחוץ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main">
        <Hero />
        <Noise />
        <How />
        <Moment />
        <Numbers />
        <Roadmap />
        <Market />
        <Team />
        <Round />
      </main>
      <Footer />
      <SilenceMeter />
    </>
  );
}
