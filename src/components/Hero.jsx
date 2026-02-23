import SoftwareMockup from './SoftwareMockup';

function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <h1 className="hero__title fade-in">
            Infrastructure de planification académique pour établissements d'enseignement supérieur.
          </h1>
          <p className="hero__subtitle fade-in fade-in-delay-1">
            neoplanis centralise la gestion des cours, des salles et des examens au sein d'une architecture SaaS sécurisée, intégrant un client desktop avec mode hors‑ligne.
          </p>
          <div className="hero__actions fade-in fade-in-delay-2">
            <a
              href="#telecharger"
              className="hero__btn hero__btn--primary"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Télécharger l'application
            </a>
            <a
              href="#plateforme"
              className="hero__btn hero__btn--secondary"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Accéder à la plateforme
            </a>
          </div>
        </div>
        <div className="hero__mockup fade-in fade-in-delay-2">
          <SoftwareMockup />
        </div>
      </div>
    </section>
  );
}

export default Hero;
