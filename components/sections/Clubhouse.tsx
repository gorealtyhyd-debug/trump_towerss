import { clubIcons } from "@/lib/content";
import { Clip } from "@/components/Clip";
import { Icon } from "@/components/Icon";

export function Clubhouse() {
  return (
    <>
      <section className="club" id="clubhouse">
        <Clip name="resort" label="Resort-style clubhouse and pool from above" />
        <div className="wrap">
          <div className="reveal">
            <div className="eyebrow">The Clubhouse</div>
            <h2 className="h2">
              Arrive at <em>indulgence.</em>
            </h2>
            <p>
              A 5-star double-height entrance lobby opens into a clubhouse and sky-amenity programme spread across 2.4 lakh sq.ft — from a temperature-controlled
              infinity pool to private dining in the sky.
            </p>
          </div>
          <div className="bign reveal">
            <b className="num">2.4 Lakh</b>
            <span>Sq.ft clubhouse &amp; sky amenities</span>
          </div>
        </div>
      </section>
      <div className="icons">
        {clubIcons.map((c) => (
          <div key={c.label}>
            <Icon name={c.icon} className="ci" strokeWidth={1.1} />
            {c.label}
          </div>
        ))}
      </div>
    </>
  );
}
