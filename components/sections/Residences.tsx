"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { commonFeatures, fmt, residences } from "@/lib/content";
import { Clip } from "@/components/Clip";

const CYCLE_MS = 5000;
const sizeText = (a: number, b: number) => (a === b ? fmt(a) : `${fmt(a)}–${fmt(b)}`);

/**
 * Expanding residence cards: hover/focus opens a card; otherwise they auto-preview
 * one by one (paused while hovered, off-screen or the tab is hidden).
 */
export function Residences() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tick, setTick] = useState(0); // restarts the progress bar
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !paused;
  useEffect(() => {
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      setActive((a) => (a + 1) % residences.length);
      setTick((t) => t + 1);
    }, CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [running, active, tick]);

  const open = useCallback((i: number) => {
    setActive(i);
    setTick((t) => t + 1);
  }, []);

  return (
    <section className="pad" id="residences">
      <div className="wrap">
        <div className="cfg-top reveal">
          <div>
            <div className="eyebrow">The Residences</div>
            <h2 className="h2" style={{ marginBottom: 0 }}>
              Four residences. <em>Choose your scale.</em>
            </h2>
          </div>
          <p className="lead">456 corner residences in four types, as registered with TS RERA — glass on two sides, private lift foyers, Italian marble and skyline views.</p>
        </div>

        <div className="reveal">
        <div
          ref={ref}
          className={`acc${running ? " running" : ""}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {residences.map((r, i) => {
            const on = i === active;
            return (
              <div
                role="button"
                key={r.key}
                className={`ac${on ? " on" : ""}`}
                onMouseEnter={() => !on && open(i)}
                onFocus={() => !on && open(i)}
                onClick={() => !on && open(i)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !on && (e.preventDefault(), open(i))}
                tabIndex={0}
                aria-expanded={on}
                aria-label={`${r.tag}, ${sizeText(r.from, r.to)} sq. ft`}
              >
                <Clip name={r.clip} label={r.alt} />
                <div className="ac-shade" aria-hidden="true" />

                {/* collapsed rail */}
                <div className="ac-rail" aria-hidden={on}>
                  <span className="ac-n num">0{i + 1}</span>
                  <span className="ac-v">
                    {r.tag}
                    <b className="num">{sizeText(r.from, r.to)} sq.ft</b>
                  </span>
                  <span className="ac-plus">+</span>
                </div>

                {/* expanded content */}
                <div className="ac-body" aria-hidden={!on}>
                  <div className="ac-top">
                    <span className="tagc">{r.tag}</span>
                    <span className="ac-n num">0{i + 1} / 0{residences.length}</span>
                  </div>
                  <div className="ac-main">
                    <div className="ac-size num">
                      {fmt(r.from)}
                      <small>
                        {r.to !== r.from ? `– ${fmt(r.to)} ` : ""}sq.ft · {r.units} residences
                      </small>
                    </div>
                    <h3>
                      {r.name} <em>{r.em}</em>
                    </h3>
                    <p className="ac-line">{r.line}</p>
                    <ul>
                      {r.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <a href="#enquire" className="btn btn-gold" data-modal data-unit={i} data-mode={i === residences.length - 1 ? "price" : "enquire"} tabIndex={on ? 0 : -1}>
                      {i === residences.length - 1 ? "Get Price" : `Enquire ${r.name}`}
                    </a>
                  </div>
                </div>

                {on && <span key={tick} className="ac-bar" aria-hidden="true" />}
              </div>
            );
          })}
        </div>
        </div>

        <div className="common reveal">
          {commonFeatures.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
