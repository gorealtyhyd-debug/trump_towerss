import { highlights } from "@/lib/content";
import { Icon } from "@/components/Icon";

export function Highlights() {
  return (
    <section className="pad alt" id="highlights">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">Why Trump Towers</div>
            <h2 className="h2">
              Designed for <em>a selected few.</em>
            </h2>
          </div>
          <p className="lead">Project highlights on Kokapet Golden Mile Road — twin icons facing 3.29 acres of HMDA park, developed by the Trump Towers team.</p>
        </div>
        <div className="hl-grid reveal">
          {highlights.map((h, i) => (
            <div className="hl" key={h.title}>
              <Icon name={h.icon} className="ic" strokeWidth={1} />
              <i>{String(i + 1).padStart(2, "0")}</i>
              <h3 className="hl-t">{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
