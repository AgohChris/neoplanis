import { useEffect, useRef, useState } from 'react';

function Problematic() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const blocks = [
    'Conflits de salles',
    'Chevauchements enseignants',
    'Organisation des examens chronophage',
  ];

  return (
    <section ref={sectionRef} className="problematic">
      <div className={`problematic__inner ${visible ? 'visible' : ''}`}>
        <h2 className="problematic__title">Une organisation académique devenue trop complexe.</h2>
        <p className="problematic__text">
          Multiplication des filières, contraintes de salles, chevauchements horaires, planification des examens… Les outils traditionnels ne suffisent plus.
        </p>
        <div className="problematic__blocks">
          {blocks.map((block, i) => (
            <div key={i} className="problematic__block">
              {block}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Problematic;
