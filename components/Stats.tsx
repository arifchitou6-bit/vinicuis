export default function Stats() {
  return (
    <section className="stats">
      <h2>En quelques chiffres</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="number">+300</span>
          <p>Matchs disputés</p>
        </div>

        <div className="stat-card">
          <span className="number">+100</span>
          <p>Buts marqués</p>
        </div>

        <div className="stat-card">
          <span className="number">+20</span>
          <p>Trophées remportés</p>
        </div>
      </div>
    </section>
  );
}