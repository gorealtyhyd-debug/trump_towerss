import { values } from "@/lib/content";

export function Value() {
  return (
    <section className="pad alt" id="value">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">Enduring Value</div>
            <h2 className="h2">
              An iconic address with <em>lasting significance.</em>
            </h2>
          </div>
        </div>
        <div className="val reveal">
          {values.map((v, i) => (
            <div className="vl" key={v.title}>
              <b className="num">{i + 1}</b>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
