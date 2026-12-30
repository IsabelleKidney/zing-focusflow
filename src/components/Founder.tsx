import founderPhoto from "@/assets/founder-isabelle.jpg";
const Founder = () => <section className="launch-section bg-secondary" id="story">
  <div className="launch-container founder-layout">
    <div className="founder-image"><img src={founderPhoto} alt="Isabelle Kidney, Founder" loading="lazy" /></div>
    <div className="founder-copy"><span className="section-label">Founder's Story</span><h2>Isabelle's story</h2><blockquote>“Zing Elate lifts my mood, boosts my energy, and sharpens my focus.”</blockquote><p className="founder-name">Isabelle Kidney<span>Founder, Zing Elate</span></p></div>
  </div>
</section>;
export default Founder;
