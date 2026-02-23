import { useEffect, useRef, useState } from 'react';

function HowItWorks() {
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

  const steps = [
    'Configuration des ressources',
    'Planification des cours',
    'Vérification des conflits',
    'Publication et export',
  ];

  return (
    <section id="fonctionnement" ref={sectionRef} className="how-it-works">
      <div className={`how-it-works__inner ${visible ? 'visible' : ''}`}>
        <h2 className="how-it-works__title">Un processus clair en quatre étapes.</h2>
        <div className="how-it-works__timeline">
          {steps.map((step, i) => (
            <div key={i} className="how-it-works__step">
              <div className="how-it-works__number">{i + 1}</div>
              <div className="how-it-works__content">
                <p className="how-it-works__text">{step}</p>
              </div>
              {i < steps.length - 1 && <div className="how-it-works__connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
