import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const navLinks = [
    { id: 'architecture', label: 'Architecture' },
    { id: 'fonctionnalites', label: 'Fonctionnalités' },
    { id: 'hors-ligne', label: 'Hors‑ligne' },
    { id: 'examens', label: 'Examens' },
    { id: 'securite', label: 'Sécurité' },
    { id: 'tarifs', label: 'Tarifs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
          <img src={logo} alt="neoplanis" />
        </a>
        <ul className="navbar__menu">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="navbar__cta"
          onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
        >
          Demander une démonstration
        </a>
        <button
          type="button"
          className="navbar__burger"
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="navbar__mobile-cta"
          onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
        >
          Demander une démonstration
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
