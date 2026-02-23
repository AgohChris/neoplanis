function SoftwareMockup() {
  return (
    <div className="mockup">
      <div className="mockup__window">
        <div className="mockup__header">
          <div className="mockup__dots">
            <span /><span /><span />
          </div>
          <div className="mockup__title">Emploi du temps - Semaine du 23 au 27 Février 2026</div>
        </div>
        <div className="mockup__body">
          <div className="mockup__sidebar">
            <div className="mockup__sidebar-item mockup__sidebar-item--active">
              <span className="mockup__icon">📅</span> Planning
            </div>
            <div className="mockup__sidebar-item">
              <span className="mockup__icon">🏫</span> Salles
            </div>
            <div className="mockup__sidebar-item">
              <span className="mockup__icon">📝</span> Examens
            </div>
          </div>
          <div className="mockup__main">
            <div className="mockup__toolbar">
              <span className="mockup__toolbar-text">Lun</span>
              <span className="mockup__toolbar-text">Mar</span>
              <span className="mockup__toolbar-text">Mer</span>
              <span className="mockup__toolbar-text">Jeu</span>
              <span className="mockup__toolbar-text">Ven</span>
              <span className="mockup__toolbar-text">Sam</span>
            </div>
            <div className="mockup__grid">
              {[...Array(15)].map((_, i) => (
                <div key={i} className={`mockup__cell ${i === 3 || i === 7 || i === 11 || i === 14 ? 'mockup__cell--filled' : ''}`}>
                  {i === 3 && <span className="mockup__event">Maths Info 1</span>}
                  {i === 7 && <span className="mockup__event">Algo & C</span>}
                  {i === 11 && <span className="mockup__event">Java</span>}
                  {i === 14 && <span className="mockup__event">POO</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SoftwareMockup;
