function CTAFinal() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cta-final">
      <div className="cta-final__inner">
        <h2 className="cta-final__title">
          Modernisez la gestion académique de votre établissement.
        </h2>
        <a
          href="#contact"
          className="cta-final__btn"
          onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
        >
          Demander une démonstration
        </a>
        <p className="cta-final__note">Réponse sous 24 heures.</p>
      </div>
    </section>
  );
}

export default CTAFinal;
