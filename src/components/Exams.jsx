function Exams() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const points = [
    'Répartition automatique des étudiants',
    'Fractionnement multi‑salles',
    'Affectation des surveillants',
    'Blocage des conflits critiques',
    'Génération des listes d\'émargement',
  ];

  return (
    <section id="examens" className="exams">
      <div className="exams__inner">
        <h2 className="exams__title">Gestion complète des examens.</h2>
        <ul className="exams__points">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
        <a
          href="#contact"
          className="exams__btn"
          onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
        >
          Voir le module examens
        </a>
      </div>
    </section>
  );
}

export default Exams;
