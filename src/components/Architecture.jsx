import { useEffect, useRef, useState } from 'react';

function Architecture() {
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

  const blocks = [
    'Application desktop C++ / Qt',
    'API sécurisée Django REST',
    'Base de données PostgreSQL isolée par établissement',
  ];

  const features = [
    'Communication HTTPS',
    'Synchronisation différée',
    'File d\'attente hors‑ligne',
    'Isolation stricte des données',
  ];

  return (
    <section id="architecture" ref={sectionRef} className="architecture">
      <div className={`architecture__inner ${visible ? 'visible' : ''}`}>
        <h2 className="architecture__title">
          Une architecture conçue pour la continuité de service.
        </h2>
        <div className="architecture__blocks">
          {blocks.map((block, i) => (
            <div key={i} className="architecture__block">
              {block}
            </div>
          ))}
        </div>
        <ul className="architecture__features">
          {features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Architecture;
