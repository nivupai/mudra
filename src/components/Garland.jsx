import { asset } from "../data/asset";
import "./Garland.css";

// The jasmine toran: a swag across the top of the page and loose strands
// hanging at either side. Decorative only.
export default function Garland({ wide = false }) {
  return (
    <div className={"garland" + (wide ? " wide" : "")} aria-hidden="true">
      <div className="garland-top" />
      <img className="garland-drape left d1" alt="" src={asset("theme/jasmine-l1.webp")} />
      <img className="garland-drape left d2" alt="" src={asset("theme/jasmine-l2.webp")} />
      <img className="garland-drape right d2" alt="" src={asset("theme/jasmine-r1.webp")} />
      <img className="garland-drape right d1" alt="" src={asset("theme/jasmine-r2.webp")} />
    </div>
  );
}
