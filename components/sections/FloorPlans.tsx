"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { floorPlans } from "@/lib/content";

const VIEWS = ["Typical floor", "Unit", "Key"];

export function FloorPlans() {
  const [i, setI] = useState(0);
  const [face, setFace] = useState<"East" | "West">("East");
  const [view, setView] = useState(0);
  const p = floorPlans[i];

  return (
    <section className="pad alt" id="floorplans">
      <div className="wrap fp">
        <div className="fp-info reveal">
          <div className="eyebrow">Floor Plans</div>
          <h2 className="h2">
            Drawn for <em>grand living.</em>
          </h2>
          <p className="lead">Four residence types, as registered with TS RERA. Choose one to see its size, layout highlights and how many homes there are.</p>
          <div className="seg" role="tablist" aria-label="Residence type" style={{ marginTop: 30 }}>
            {floorPlans.map((f, k) => (
              <button key={f.name} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
                {f.name}
                {k === floorPlans.length - 1 ? " Duplex" : ""}
              </button>
            ))}
          </div>
          <div className="seg sq" role="tablist" aria-label="Facing" style={{ marginTop: 12 }}>
            {(["East", "West"] as const).map((f) => (
              <button key={f} type="button" role="tab" aria-selected={f === face} className={f === face ? "on" : ""} onClick={() => setFace(f)}>
                {f} facing
              </button>
            ))}
          </div>
          <h3>
            {p.name} <em>{p.em}</em>
          </h3>
          <div className="meta">
            {face} facing · {p.meta}
          </div>
          <ul className="fp-rooms">
            {p.rooms.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="areas">
            <div>
              <span>Saleable area</span>
              <b className="num">
                {p.sizeLabel}
                <small>sq.ft</small>
              </b>
            </div>
            <div>
              <span>Residences</span>
              <b className="num">{p.units}</b>
            </div>
            <div>
              <span>Towers</span>
              <b className="num">
                2<small>× G+64</small>
              </b>
            </div>
          </div>
          <p className="rera-note">Sizes and unit counts as registered with TS RERA P02400010871.</p>
          <a href="#enquire" className="btn btn-navy" data-modal data-mode="plans" data-unit={i}>
            Request Detailed Plans
          </a>
        </div>
        <div className="reveal">
          {/* Plans are gated: blurred preview, click opens the enquiry form ("plans" mode) */}
          <a href="#enquire" className="plan-card locked" data-modal data-mode="plans" data-unit={i} aria-label={`Unlock the ${p.name} ${p.em} floor plan — request detailed plans`}>
            <div className="plan-sheet">
              <span className="tagp">Floor plan — from brochure</span>
              <span className="n">N</span>
              <svg
                className="plan-blur"
                viewBox="0 0 400 300"
                fill="none"
                stroke="#232C3D"
                strokeOpacity=".55"
                strokeWidth="1.4"
                aria-hidden="true"
                style={{ transform: face === "West" ? "scaleX(-1)" : undefined }}
                dangerouslySetInnerHTML={{ __html: p.svg }}
              />
              <span className="plan-lock">
                <span className="lk">
                  <Icon name="Lock" className="size-5" strokeWidth={1.3} />
                </span>
                <b>
                  {p.name} {p.em} Floor Plan
                </b>
                <small>
                  {p.sizeLabel} sq.ft · {face} facing · {p.units} residences
                </small>
                <span className="lk-btn">View Floor Plan</span>
              </span>
            </div>
            <div className="plan-foot">
              <span>
                {p.name} · {p.sizeLabel} sq.ft · {face} facing
              </span>
              <span>Detailed plan on request</span>
            </div>
          </a>
          <div className="plan-thumbs">
            {VIEWS.map((v, k) => (
              <button key={v} type="button" data-modal data-mode="plans" data-unit={i} className={k === view ? "on" : ""} onClick={() => setView(k)}>
                <Icon name="Lock" className="size-3" strokeWidth={1.6} /> {v} plan
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
