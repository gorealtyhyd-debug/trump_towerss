import { site } from "@/lib/site";
import { Icon } from "@/components/Icon";

export function FloatingButton() {
  const wa = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in Trump Towers Hyderabad.")}`
    : "#enquire";
  return (
    <div className="float">
      <a href={wa} className="wa" aria-label="Chat on WhatsApp" {...(site.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : { "data-modal": "" })}>
        <Icon name="MessageCircle" className="fi" strokeWidth={1.5} />
      </a>
      <a href="#enquire" data-modal aria-label="Enquire">
        <Icon name="Phone" className="fi" strokeWidth={1.5} />
      </a>
    </div>
  );
}
