import { Headphones, AudioLines, CircleCheck } from "lucide-react";
const steps = [
  { icon: Headphones, title: "Clip", description: "The gentle clip sits comfortably on your ear delivering a mild microcurrent and soothing audio." },
  { icon: AudioLines, title: "Press play", description: "On the handheld controller, choose Focus, Relax or Boost and your preferred soundbath." },
  { icon: CircleCheck, title: "Feel the shift", description: "Work, meditate, or listen to music while neuromodulation technology activates neural pathways for enhanced focus, calm, and vitality." },
];
const Science = () => <section id="how-it-works" className="launch-section bg-secondary">
  <div className="launch-container">
    <div className="section-heading"><span className="section-label">How It Works</span><h2>Three Steps to Peak Performance</h2><p>Stimulation of the vagus nerve at the outer ear projects neural impulses to the brainstem, producing therapeutic effects throughout other regions of the brain.</p></div>
    <div className="steps-grid">{steps.map(({icon: Icon, title, description}, i) => <article className="step-card" key={title}><div className="step-top"><Icon size={32} strokeWidth={1.4} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
  </div>
</section>;
export default Science;
