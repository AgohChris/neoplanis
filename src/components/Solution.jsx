import { useEffect, useRef, useState } from 'react';

function Solution() {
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

  const items = [
    { title: 'Détection des conflits', desc: 'Identification des chevauchements et incohérences.' },
    { title: 'Gestion des salles', desc: 'Inventaire et affectation selon les contraintes.' },
    { title: 'Planification des examens', desc: 'Répartition des étudiants, surveillants et salles.' },
    { title: 'Synchronisation hors‑ligne', desc: 'Base locale embarquée, synchronisation différée.' },
  ];

  return (
    <section id="fonctionnalites" ref={sectionRef} className="solution">
      <div className={`solution__inner ${visible ? 'visible' : ''}`}>
        <h2 className="solution__title">Une plateforme conçue pour la rigueur universitaire.</h2>
        <p className="solution__text">
          neoplanis structure vos données, vérifie les incohérences et sécurise votre planification académique.
        </p>
        <div className="solution__grid">
          {items.map((item, i) => (
            <div key={i} className="solution__card">
              <h3 className="solution__card-title">{item.title}</h3>
              <p className="solution__card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Solution;
