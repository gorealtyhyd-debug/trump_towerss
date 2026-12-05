import { travelTiers } from "@/lib/content";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section className="pad dark" id="location">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">Location</div>
            <h2 className="h2">
              Connected to everything <em>that matters.</em>
            </h2>
          </div>
          <p className="lead">
            Set on Golden Mile Road — moments from Neopolis, the Financial District and Gachibowli, with effortless access to the Outer Ring Road and the airport.
          </p>
        </div>
        <div className="loc">
          <div className="reveal">
            <div className="map">
              <iframe
                title="Trump Towers Hyderabad on Google Maps"
                src={site.geo.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="map-foot">
              <span>
                {site.geo.street}, {site.geo.locality}, {site.geo.city} {site.geo.postalCode} · {site.geo.lat.toFixed(4)}° N, {site.geo.lng.toFixed(4)}° E
              </span>
              <a href={site.geo.mapsUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps ↗
              </a>
            </div>
          </div>
          <div className="tiers reveal">
            {travelTiers.map((t) => (
              <div className="tier" key={t.time}>
                <b className={t.sub === "Minutes" ? "num" : undefined}>
                  {t.time}
                  <small>{t.sub}</small>
                </b>
                <ul>
                  {t.places.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
