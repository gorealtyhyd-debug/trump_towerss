import { Clip } from "@/components/Clip";
import { EnquiryForm } from "./EnquiryForm";

export function Enquiry() {
  return (
    <section className="enq" id="enquire">
      <Clip name="tower" decorative />
      <div className="enq-card reveal">
        <div className="eyebrow center">Residences from ₹5.83 Cr</div>
        <h2>
          Come see <em>the icon.</em>
        </h2>
        <p>Priority EOI from ₹16,200/sq.ft — limited initial quota. Book a private presentation.</p>
        <EnquiryForm idPrefix="enq" submitLabel="Book a Private Presentation" />
      </div>
    </section>
  );
}
