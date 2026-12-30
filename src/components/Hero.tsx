import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import heroImage1 from "@/assets/hero-student-library.jpg";
import heroImage2 from "@/assets/hero-woman-social.jpg";
import heroImage3 from "@/assets/hero-leader-office.jpg";

const slides = [
  { image: heroImage1, label: "Focus", headline: "You looked up and it was dark outside. The essay's done.", position: "65% center", zoom: 1 },
  { image: heroImage2, label: "Vitality", headline: "You said yes to the night out. And you meant it.", position: "65% center", zoom: 1 },
  { image: heroImage3, label: "Calm", headline: "The day's over. And for once, your head knows it.", position: "65% center", zoom: 1.12 },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setCurrent(i => (i + 1) % slides.length), 9000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, current]);
  const select = (i: number) => setCurrent((i + slides.length) % slides.length);
  return (
    <section className="launch-hero" aria-roledescription="carousel" aria-label="Meet your everyday modes">
      <div className="hero-photographs" aria-hidden="true">
        {slides.map((slide, i) => <img key={slide.label} src={slide.image} alt="" fetchPriority={i === 0 ? "high" : "auto"} className={`hero-photo ${i === current ? "is-current" : ""}`} style={{ objectPosition: slide.position, transform: `scale(${slide.zoom})` }} />)}
      </div>
      <div className="hero-warm-overlay" />
      <div className="launch-container hero-copy">
        <div className="hero-copy-inner" aria-live={paused ? "polite" : "off"}>
          {slides.map((slide, i) => <div key={slide.label} className={`hero-message ${i === current ? "is-current" : ""}`} aria-hidden={i !== current}>
            <span className="section-label">{slide.label}</span>
            <h1>{slide.headline}</h1>
            <p>ZingL8. Vagus Nerve Stimulation and music in one small device.</p>
          </div>)}
          <a className="reserve-button" href="#reserve">Reserve yours <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-controls launch-container">
        <div className="hero-tabs">{slides.map((slide, i) => <button key={slide.label} onClick={() => select(i)} aria-label={`Show ${slide.label} slide`} aria-pressed={i === current} className={i === current ? "is-active" : ""}><span className="slide-dot" />{slide.label}</button>)}</div>
        <div className="hero-arrows">
          <button aria-label="Previous slide" onClick={() => select(current - 1)}><ChevronLeft size={20} /></button>
          <button aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          <button aria-label="Next slide" onClick={() => select(current + 1)}><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
