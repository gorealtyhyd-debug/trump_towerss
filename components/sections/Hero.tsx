import { heroStats, img, vid } from "@/lib/content";
import { site } from "@/lib/site";
import { fmt, inr } from "@/lib/content";

/** Hero — Lumbini layout: full-bleed film, tagline, price + offer cards, pill CTAs, stats bar, vertical RERA mark. */
export function Hero() {
  const from = 3600 * site.eoiRate;
  return (
    <section className="hero2" aria-label="Trump Towers Hyderabad">
      <div className="h2-media">
        <video autoPlay muted loop playsInline poster={img("hero-poster.jpg")} src={vid("hero.mp4")} aria-hidden="true" />
      </div>
      <span className="h2-rera" aria-hidden="true">
        TS RERA · {site.rera}
      </span>

      <div className="wrap-wide h2-inner">
        <div className="eyebrow reveal">
          <span className="hide-sm">Trump Towers Hyderabad · </span>Kokapet · Now open for priority EOI
        </div>
        <h1 className="h2-title reveal">
          A global icon, <em>rising</em> over Kokapet.
        </h1>
        <p className="h2-sub reveal">
          456 branded residences across two 65-storey towers on Golden Mile Road — joined by a sky bridge at the 28th floor, with the Trump Club above it.
        </p>
        <div className="h2-cards reveal">
          <div className="h2-price">
            <span>Residences starting at</span>
            <b className="num">
              {inr(from).replace(" Cr", "")}
              <em> Cr</em>
              <small>onwards</small>
            </b>
          </div>
          <div className="h2-offer">
            <span>Limited period</span>
            <p>
              Priority EOI from ₹{fmt(site.eoiRate)}/sq.ft — only {site.eoiSlots} slots left
            </p>
          </div>
        </div>
        <div className="h2-ctas reveal">
          <a href="#enquire" className="pill solid" data-modal>
            Enquire Now
          </a>
          <a href="#residences" className="pill">
            Residences
          </a>
          <a href="#floorplans" className="pill">
            Floor Plans
          </a>
        </div>
      </div>

      <div className="h2-stats">
        <div className="wrap-wide">
          {heroStats.map((s) => (
            <div key={s.label}>
              <b className="num">{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
