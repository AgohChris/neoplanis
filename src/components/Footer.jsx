function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          <div className="footer__col">
            <h4 className="footer__col-title">Produit</h4>
            <ul className="footer__links">
              <li><a href="#architecture" onClick={(e) => { e.preventDefault(); scrollToSection('architecture'); }}>Architecture</a></li>
              <li><a href="#fonctionnalites" onClick={(e) => { e.preventDefault(); scrollToSection('fonctionnalites'); }}>Fonctionnalités</a></li>
              <li><a href="#hors-ligne" onClick={(e) => { e.preventDefault(); scrollToSection('hors-ligne'); }}>Mode hors‑ligne</a></li>
              <li><a href="#examens" onClick={(e) => { e.preventDefault(); scrollToSection('examens'); }}>Module examens</a></li>
              <li><a href="#securite" onClick={(e) => { e.preventDefault(); scrollToSection('securite'); }}>Sécurité</a></li>
              <li><a href="#tarifs" onClick={(e) => { e.preventDefault(); scrollToSection('tarifs'); }}>Tarifs</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Entreprise</h4>
            <ul className="footer__links">
              <li><a href="#contact">À propos</a></li>
              <li><a href="#contact">Carrières</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__links">
              <li><a href="mailto:contact@neoplanis.com">contact@neoplanis.com</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Demander une démonstration</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          © 2026 neopy. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
