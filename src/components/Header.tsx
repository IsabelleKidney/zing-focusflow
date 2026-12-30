import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoSrc from "@/assets/zing-logo-header.png";

const navItems = [
  { name: "How it works", href: "#how-it-works" },
  { name: "The device", href: "#products" },
  { name: "Questions", href: "#faq" },
];
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return <header className="launch-header">
    <div className="launch-container header-inner">
      <a href="#" aria-label="Zing Elate home"><img src={logoSrc} alt="Zing Elate" className="launch-logo" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(item => <a key={item.name} href={item.href}>{item.name}</a>)}
        <a href="#reserve" className="reserve-button">Reserve yours <span aria-hidden="true">↗</span></a>
      </nav>
      <button className="mobile-menu-toggle" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
    </div>
    {isOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
      {navItems.map(item => <a key={item.name} href={item.href} onClick={() => setIsOpen(false)}>{item.name}</a>)}
      <a href="#reserve" className="reserve-button" onClick={() => setIsOpen(false)}>Reserve yours</a>
    </nav>}
  </header>;
};
export default Header;
