import { signature } from "@/lib/content";
import { Clip } from "@/components/Clip";
import { Icon } from "@/components/Icon";

export function Signature() {
  return (
    <section className="sig" id="signature">
      <div className="sig-img">
        <Clip name="rooftop" label="Sky deck amenity terrace from above" />
        <div className="chip">
          <b className="num">1st</b>
          <span>Floating sky deck in Hyderabad</span>
        </div>
      </div>
      <div className="sig-tx reveal">
        <div className="eyebrow">Signature feature</div>
        <h2 className="h2">
          The bridge <em>between icons.</em>
        </h2>
        <p>A suspended sky bridge joins the twin towers at the 28th floor. Above it, the Trump Club — a landscaped club floor spanning both towers and open to the city on every side — houses lounges, observation decks and sky dining.</p>
        <ul>
          {signature.map((s) => (
            <li key={s.title}>
              <Icon name={s.icon} className="si" strokeWidth={1.3} />
              <div>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
