import { Target, Sparkles, Heart } from "lucide-react";
const modes = [
  { icon: Target, title: "Focus", text: "Laser-sharp concentration within minutes" },
  { icon: Sparkles, title: "Vitality", text: "Energy and mood boost with daily practice" },
  { icon: Heart, title: "Calm", text: "Deep calm while reading or watching TV" },
];
const Features = () => <section id="features" className="launch-section bg-background">
  <div className="launch-container">
    <div className="section-heading"><span className="section-label">Why Zing Elate</span><h2>Three Powerful Modes</h2><p>Where neuroscience meets performance. Choose your mode and transform your day.</p></div>
    <div className="mode-grid">{modes.map(({icon: Icon, title, text}) => <article key={title} className="mode-card"><Icon size={30} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div>
</section>;
export default Features;
