import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section className="pad" id="faq">
      <div className="wrap faq">
        <div className="reveal">
          <div className="eyebrow">FAQ</div>
          <h2 className="h2">
            Everything you <em>need to know.</em>
          </h2>
          <p className="lead">Location, pricing, approvals, floor plans and priority booking — answered.</p>
          <div className="btns" style={{ marginTop: 30 }}>
            <a href="#enquire" className="btn btn-navy" data-modal>
              Ask a Question
            </a>
          </div>
        </div>
        <div className="reveal">
          {faqs.map((f, i) => (
            <details className="qa" key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
