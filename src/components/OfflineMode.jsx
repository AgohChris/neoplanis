import { useEffect, useRef, useState } from 'react';

function OfflineMode() {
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

  const points = [
    'Base locale embarquée',
    'Synchronisation différée',
    'Gestion des conflits',
    'Indicateur d\'état réseau',
  ];

  return (
    <section id="hors-ligne" ref={sectionRef} className="offline-mode">
      <div className={`offline-mode__inner ${visible ? 'visible' : ''}`}>
        <h2 className="offline-mode__title">
          Continuité opérationnelle même en cas d'instabilité réseau.
        </h2>
        <p className="offline-mode__text">
          Le client desktop intègre une base locale embarquée permettant la consultation et la modification des données hors connexion.
          La synchronisation s'effectue automatiquement au rétablissement du réseau.
        </p>
        <ul className="offline-mode__points">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default OfflineMode;
