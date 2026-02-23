import { useEffect, useRef, useState } from 'react';

function Pricing() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const plans = ['Starter', 'Pro', 'Enterprise'];

  return (
    <section id="tarifs" ref={sectionRef} className="pricing">
      <div className={`pricing__inner ${visible ? 'visible' : ''}`}>
        <h2 className="pricing__title">Modèle économique</h2>
        <p className="pricing__subtitle">
          Facturation annuelle adaptée aux cycles budgétaires universitaires.
        </p>
        <div className="pricing__grid">
          {plans.map((name, i) => (
            <div key={i} className={`pricing__card ${i === 1 ? 'pricing__card--highlight' : ''}`}>
              <h3 className="pricing__card-name">{name}</h3>
              <div className="pricing__prices">
                <div className="pricing__price-row">
                  <span>1 500 FCFA / mois</span>
                </div>
                <div className="pricing__price-row pricing__price-row--annual">
                  <span>14 400 FCFA / an (−20%)</span>
                </div>
              </div>
              <a
                href="#contact"
                className={`pricing__btn ${i === 1 ? 'pricing__btn--primary' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                Choisir cette offre
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
