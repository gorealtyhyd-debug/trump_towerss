import { Clip } from "@/components/Clip";

export function Vista() {
  return (
    <section className="vista" aria-label="270 degree green vistas">
      <Clip name="golf" label="Green vistas at sunrise" />
      <div className="wrap reveal">
        <div className="eyebrow">Facing the HMDA park</div>
        <h2 className="h2">
          Space to soar, <em>never out of touch with nature.</em>
        </h2>
        <p>
          Every residence opens to 270° unobstructed green vistas across the 3.29-acre HMDA park — framed by dual-side glass façades and private cantilever sky
          balconies.
        </p>
      </div>
      <div className="deg reveal">
        <b className="num">270°</b>
        <span>Unobstructed green vistas</span>
      </div>
    </section>
  );
}
