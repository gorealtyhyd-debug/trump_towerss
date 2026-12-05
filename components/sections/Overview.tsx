import Image from "next/image";
import { img, overviewFacts } from "@/lib/content";
import { Clip } from "@/components/Clip";

export function Overview() {
  return (
    <section className="pad" id="overview">
      <div className="wrap ov">
        <div className="ov-img reveal">
          <Image className="main" src={img("towers.jpg")} alt="Trump Towers Hyderabad twin towers with golden crowns and sky bridge" width={1376} height={768} />
          <Clip name="arrival" className="small" label="Private arrival experience" />
          <div className="badge">
            <b className="num">2026</b>
            <span>Launched</span>
          </div>
        </div>
        <div className="reveal">
          <div className="eyebrow">Overview</div>
          <h2 className="h2">
            An address the world <em>will recognise.</em>
          </h2>
          <p>
            An internationally recognised residential address is arriving at Golden Mile Road, Kokapet. Trump Towers Hyderabad brings iconic architecture,
            private residences, global luxury standards and an exclusive lifestyle designed for a selected few.
          </p>
          <p>
            Two 65-storey towers rise approximately 800 feet, joined by a suspended sky bridge at the 28th floor. Above it sits the Trump Club, a landscaped club
            floor spanning both towers and open to the city on every side — every detail composed for residents who expect nothing less than the world&apos;s
            finest branded addresses.
          </p>
          <div className="facts">
            {overviewFacts.map((f) => (
              <div className="fact" key={f.label}>
                <b className="num">
                  {f.value}
                  <small>{f.label}</small>
                </b>
              </div>
            ))}
          </div>
          <div className="btns">
            <a href="#enquire" className="btn btn-navy" data-modal>
              Book a Private Presentation
            </a>
            <a href="#enquire" className="btn btn-line" data-modal>
              Request Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
