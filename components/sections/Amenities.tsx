import Image from "next/image";
import { amenities, img } from "@/lib/content";
import { Clip } from "@/components/Clip";

export function Amenities() {
  return (
    <section className="pad" id="amenities">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <div className="eyebrow">Amenities</div>
            <h2 className="h2">
              A private world <em>above the city.</em>
            </h2>
          </div>
          <p className="lead">Morning laps in the infinity pool. An evening on the sky deck. Dinner with the skyline at your table.</p>
        </div>
      </div>
      <div className="wrap-wide">
        <div className="mosaic reveal">
          <div className="mt w2 h2r">
            <Clip name="coast" label="Skyline views" />
            <span className="cap">Skyline views from the sky lounge</span>
          </div>
          <div className="mt h2r">
            <Clip name="lobby" label="Double-height arrival lobby" />
            <span className="cap">5-star double-height lobby</span>
          </div>
          <div className="mt tx">
            <i>01</i>
            <h3>Sky lounge</h3>
            <p>Cantilevered lounges between the towers.</p>
          </div>
          <div className="mt">
            <Image src={img("am-lounge.jpg")} alt="Residents' lounge" width={1200} height={816} sizes="25vw" />
            <span className="cap">Residents&apos; lounge</span>
          </div>
          <div className="mt">
            <Image src={img("am-pool.jpg")} alt="Infinity pool terrace" width={1200} height={800} sizes="25vw" />
            <span className="cap">Infinity pool</span>
          </div>
          <div className="mt tx g">
            <i>02</i>
            <h3>Glass observation deck</h3>
            <p>The city, 64 floors below.</p>
          </div>
          <div className="mt tx">
            <i>03</i>
            <h3>Fitness &amp; spa</h3>
            <p>Gym, steam, sauna and treatment rooms.</p>
          </div>
          <div className="mt">
            <Image src={img("am-podium.jpg")} alt="Landscaped podium at dusk" width={1200} height={800} sizes="25vw" />
            <span className="cap">Landscaped podium</span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <ul className="am-list reveal">
          {amenities.map((a, i) => (
            <li key={a}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
