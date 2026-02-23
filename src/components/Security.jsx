import { useEffect, useRef, useState } from 'react';

function Security() {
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
    'Isolation des données par établissement',
    'Sauvegardes automatiques',
    'Synchronisation sécurisée',
    'Mode hors‑ligne intégré',
  ];

  return (
    <section id="securite" ref={sectionRef} className="security">
      <div className={`security__inner ${visible ? 'visible' : ''}`}>
        <h2 className="security__title">Conçu pour un environnement académique exigeant.</h2>
        <p className="security__subtitle">
          Données protégées. Processus maîtrisés.
        </p>
        <div className="security__grid">
          {items.map((item, i) => (
            <div key={i} className="security__card">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Security;
