import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle } from "lucide-react";
const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (email) { setDone(true); setEmail(""); } };
  return <section id="reserve" className="launch-section reserve-section bg-secondary"><div className="launch-container reserve-inner">
    {done ? <><CheckCircle size={44} className="text-foreground mx-auto mb-5" /><h2>You're In.</h2><p>Watch your inbox for exclusive updates.</p></> : <><span className="section-label">Stay Ahead</span><h2>Reserve yours</h2><p>Get exclusive updates, early access, and performance tips.</p><form onSubmit={submit} className="reserve-form"><label htmlFor="reservation-email" className="sr-only">Your email</label><Input id="reservation-email" type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required className="reservation-input" /><Button type="submit" className="reserve-button">Reserve yours <span aria-hidden="true">↗</span></Button></form><p className="reserve-note">No spam. Unsubscribe anytime.</p></>}
  </div></section>;
};
export default Subscribe;
