import productPhoto from "@/assets/handheld-device.png";
import earpiece from "@/assets/earpiece.png";
import { Cable, BookOpen } from "lucide-react";
const Products = () => <section id="products" className="launch-section bg-background">
  <div className="launch-container">
    <div className="device-layout">
      <div className="device-photo"><img src={productPhoto} alt="Zing Elate handheld controller" loading="lazy" /><img className="device-earpiece" src={earpiece} alt="Premium earpiece" loading="lazy" /></div>
      <div className="device-copy"><span className="section-label">The device</span><h2>The Zing Elate System</h2><p>The complete neurostimulation system for laser focus, deep calm, and sustained energy.</p><div className="launch-price"><span>Expected price</span><strong>€199</strong></div><p className="launch-date">Launching 2027</p><a className="reserve-button" href="#reserve">Reserve yours <span aria-hidden="true">↗</span></a></div>
    </div>
    <div className="box-contents"><h3>What's in the box</h3><ul><li><span className="box-number">01</span>Handheld Controller</li><li><span className="box-number">02</span>Premium Earpiece</li><li><Cable size={22} />USB-C Cable</li><li><BookOpen size={22} />Quick Start Guide</li></ul></div>
  </div>
</section>;
export default Products;
