"use client";
import Image from "next/image";
import { useState } from "react";
import { img, masterPlan, masterPlanStats } from "@/lib/content";

export function MasterPlan() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <section className="pad dark" id="masterplan">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">Master Plan</div>
            <h2 className="h2">
              Two towers, <em>one bridge.</em>
            </h2>
          </div>
          <p className="lead">
            A 4.5-acre parcel with the towers set back from Golden Mile Road, a landscaped podium between them and the HMDA park beyond. Tap a pin to explore.
          </p>
        </div>
      </div>
      <div className="wrap-wide reveal">
        <div className="mp-frame" onMouseLeave={() => setOn(null)}>
          <Image src={img("masterplan.jpg")} alt="Trump Towers Hyderabad site master plan" width={1376} height={768} sizes="(max-width: 1400px) 100vw, 1320px" />
          <span className="tagl">Master plan — from brochure</span>
          <span className="compass" aria-hidden="true">
            N
          </span>
          {masterPlan.map((p) => (
            <button
              key={p.n}
              type="button"
              className={`pin${on === p.n ? " on" : ""}${p.x > 75 ? " r" : p.x < 20 ? " l" : ""}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onMouseEnter={() => setOn(p.n)}
              onFocus={() => setOn(p.n)}
              onClick={() => setOn(p.n)}
              aria-label={p.label}
            >
              {p.n}
              <em>{p.label}</em>
            </button>
          ))}
        </div>
      </div>
      <div className="wrap">
        <div className="mp-stats reveal">
          {masterPlanStats.map((s) => (
            <div key={s.label}>
              <b className="num">{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <ul className="legend reveal">
          {masterPlan.map((p) => (
            <li key={p.n} className={on === p.n ? "on" : ""} onMouseEnter={() => setOn(p.n)} onClick={() => setOn(p.n)}>
              <b>{String(p.n).padStart(2, "0")}</b>
              {p.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
