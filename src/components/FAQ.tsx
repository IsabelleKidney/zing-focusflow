import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const faqs = [
  { q: "How do I use Zing Elate?", a: "Clip the earpiece onto the small flap at the front of your ear canal (the tragus). Turn on the handheld device and gentle neurostimulation will start automatically. You can also play soothing soundbaths to intensify your relaxation and focus." },
  { q: "Can I use it while working or studying?", a: "Absolutely! Zing Elate is designed for active use. Listen to focus music, take calls, or work at your desk while benefiting from stimulation." },
  { q: "How quickly will I notice results?", a: "Many users notice improved focus within minutes. Use relaxation mode while reading or watching TV to unwind more quickly." },
  { q: "How do I use Boost Mode?", a: "Integrate into a daily 45-minute meditation with the Boost mode and soothing soundbath. After 4–6 weeks of daily practice, you should feel like a new person!" },
  { q: "Is it safe to use?", a: "Yes, CE-marked taVNS technology, well-researched and non-invasive." },
];
const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="faq" className="launch-section bg-background"><div className="launch-container faq-layout"><div className="section-heading"><span className="section-label">Questions</span><h2>Questions & Answers</h2></div><div className="faq-list">{faqs.map((faq, i) => <div className="faq-item" key={faq.q}><h3><button aria-expanded={open === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpen(open === i ? null : i)}>{faq.q}{open === i ? <Minus size={22} /> : <Plus size={22} />}</button></h3><div id={`faq-answer-${i}`} hidden={open !== i}><p>{faq.a}</p></div></div>)}</div></div></section>;
};
export default FAQ;
