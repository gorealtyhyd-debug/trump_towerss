import Image from "next/image";
import { img, legacy } from "@/lib/content";

export function Legacy() {
  return (
    <section className="pad" id="legacy">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">The Legacy</div>
            <h2 className="h2">
              Trump Towers <em>across India.</em>
            </h2>
          </div>
          <p className="lead">The iconic footprint of Trump-branded residences — Mumbai, Pune, Gurgaon, Kolkata, and now Hyderabad.</p>
        </div>
        <div className="leg reveal">
          {legacy.map((l) => (
            <div className={`lc${l.now ? " now" : ""}`} key={l.city}>
              <div className="pic">
                <Image
                  src={img(l.image)}
                  alt={`Trump Towers ${l.city}`}
                  width={900}
                  height={672}
                  sizes="(max-width: 640px) 100vw, 20vw"
                  style={l.now ? { objectPosition: "100% 50%" } : undefined}
                />
                <span className="yr num">{l.year}</span>
              </div>
              <h3>{l.city}</h3>
              <span>{l.area}</span>
              <p>{l.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
