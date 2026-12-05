import { nav } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <a href="#top" className="logo">
              <b>TRUMP</b>
              <i>TOWERS · HYDERABAD</i>
            </a>
            <h3>
              An address the world <em>will recognise.</em>
            </h3>
            <a href="#enquire" className="btn btn-gold" data-modal style={{ height: 46 }}>
              Enquire Now
            </a>
          </div>
          <div>
            <h4 className="fh">Explore</h4>
            <ul>
              {[...nav, { href: "#pricing", label: "Pricing" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="fh">Legal</h4>
            <ul>
              <li>Privacy policy</li>
              <li>Terms &amp; conditions</li>
              <li>Channel partner disclaimer</li>
            </ul>
          </div>
          <div>
            <h4 className="fh">Site</h4>
            <address className="faddr">
              {site.name}
              <br />
              {site.geo.street}, {site.geo.locality},<br />
              {site.geo.city}, {site.geo.region} {site.geo.postalCode}, India
            </address>
            <h4 className="fh" style={{ marginTop: 24 }}>
              RERA
            </h4>
            <ul>
              <li>
                TS RERA No. {site.rera}
                <br />
                Promoter: {site.reraPromoter}
                <br />
                HMDA: {site.hmda}
                <br />
                <a href="https://rera.telangana.gov.in" target="_blank" rel="noopener noreferrer">
                  rera.telangana.gov.in
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-bot">
          <p>{site.disclaimer}</p>
          <b>RERA · {site.rera}</b>
        </div>
      </div>
    </footer>
  );
}
