"use client";
import { useState } from "react";
import { calcConfigs, fmt, inr, paymentPlan } from "@/lib/content";
import { site } from "@/lib/site";

/** Investment calculator: pick a residence + size, see EOI vs launch value, saving and the payment schedule. */
export function Pricing() {
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const c = calcConfigs[ci];
  const size = c.sizes[si];
  const many = c.sizes.length > 1;

  const eoi = size * site.eoiRate;
  const launch = size * site.launchRate;
  const save = launch - eoi;
  const eoiPct = (site.eoiRate / site.launchRate) * 100;
  const fill = many ? (si / (c.sizes.length - 1)) * 100 : 100;

  function pick(i: number) {
    setCi(i);
    setSi(0);
  }

  return (
    <section className="pad dark pricing" id="pricing">
      <div className="wrap">
        <div className="head center reveal">
          <div className="eyebrow center">Investment</div>
          <h2 className="h2">
            Priority <em>allocation.</em>
          </h2>
          <p className="lead">EOIs are open — early registrants get priority allocation ahead of the formal sales launch. Configure your residence to see the EOI value, your saving and what falls due at each stage.</p>
        </div>

        <div className="calc reveal">
          {/* ---------- configure ---------- */}
          <div className="calc-l">
            <div className="step">
              <span className="sn num">01</span>
              <span className="sl">Choose your residence</span>
            </div>
            <div className="cfgs" role="radiogroup" aria-label="Residence">
              {calcConfigs.map((x, i) => (
                <button key={x.key} type="button" role="radio" aria-checked={i === ci} className={i === ci ? "on" : ""} onClick={() => pick(i)}>
                  <b>{x.label}</b>
                  <em>{x.sub}</em>
                  <span className="num">
                    {x.sizes.length > 1 ? `${fmt(x.sizes[0])}–${fmt(x.sizes[x.sizes.length - 1])}` : fmt(x.sizes[0])} sq.ft
                  </span>
                </button>
              ))}
            </div>

            <div className="step">
              <span className="sn num">02</span>
              <span className="sl">{many ? `Choose a registered size (${c.sizes.length} options)` : "Registered size"}</span>
            </div>
            <div className="size-read">
              <b className="num">{fmt(size)}</b>
              <span>sq.ft</span>
            </div>
            {many ? (
              <>
                <input
                  className="range"
                  type="range"
                  min={0}
                  max={c.sizes.length - 1}
                  step={1}
                  value={si}
                  onChange={(e) => setSi(Number(e.target.value))}
                  aria-label="Residence size in square feet"
                  aria-valuetext={`${fmt(size)} square feet`}
                  style={{ ["--fill" as string]: `${fill}%` }}
                />
                <div className="range-ends num">
                  <span>{fmt(c.sizes[0])}</span>
                  <span>{fmt(c.sizes[c.sizes.length - 1])}</span>
                </div>
              </>
            ) : (
              <p className="fixed-size">Every {c.label} {c.sub.toLowerCase()} is {fmt(size)} sq.ft, as registered with TS RERA.</p>
            )}

            <div className="offer">
              <div>
                <span>Priority EOI</span>
                <b className="num">₹{fmt(site.eoiRate)}</b>
                <small>/sq.ft</small>
              </div>
              <div className="vs">vs</div>
              <div className="dim">
                <span>Launch price</span>
                <b className="num">₹{fmt(site.launchRate)}</b>
                <small>/sq.ft</small>
              </div>
            </div>
            <div className="slots">
              <i />
              Limited initial quota · only {site.eoiSlots} slots remaining
            </div>
          </div>

          {/* ---------- estimate ---------- */}
          <div className="calc-r" aria-live="polite">
            <div className="est-h">
              <span>
                Your estimate · {c.label} {c.sub}, {fmt(size)} sq.ft
              </span>
            </div>
            <div className="est-big">
              <span>Priority EOI value</span>
              <b className="num">{inr(eoi)}</b>
            </div>

            <div className="cmp">
              <div className="cmp-row">
                <span className="cl">Launch price</span>
                <div className="track">
                  <i className="launch" style={{ width: "100%" }} />
                </div>
                <b className="num">{inr(launch)}</b>
              </div>
              <div className="cmp-row">
                <span className="cl">Priority EOI</span>
                <div className="track">
                  <i className="eoi" style={{ width: `${eoiPct}%` }} />
                  <i className="gap" style={{ left: `${eoiPct}%`, width: `${100 - eoiPct}%` }} />
                </div>
                <b className="num">{inr(eoi)}</b>
              </div>
              <div className="save-pill">
                You save <b className="num">{inr(save)}</b> · instant benefit
              </div>
            </div>

            <div className="sched">
              <div className="sched-h">
                <span>Indicative payment schedule (CLP)</span>
                <span>Amount</span>
              </div>
              {paymentPlan.map((p, i) => (
                <div className={`sr${i === 0 ? " first" : ""}`} key={p.label}>
                  <span className="sp num">{p.pct}%</span>
                  <span className="sm">
                    {p.label}
                    {i === 0 && <em>Due at EOI</em>}
                  </span>
                  <span className="sa num">{inr((eoi * p.pct) / 100)}</span>
                </div>
              ))}
            </div>

            <div className="calc-cta">
              <a href="#enquire" className="btn btn-navy" data-modal data-mode="price" data-unit={ci}>
                Reserve Priority EOI
              </a>
              <p>*Basic cost only. Indicative; excludes statutory charges, taxes and other applicable costs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
