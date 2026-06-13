export default function Statistiques() {
  return (
    <main className="stats-page">
      <section className="stats-hero">
        <h1>Statistiques</h1>
        <p>Les chiffres qui définissent la carrière de Vinícius Júnior.</p>
      </section>

      <section className="stats-grid-pro">
        <div className="stat-box">
          <h2>376</h2>
          <p>Matchs avec le Real Madrid</p>
        </div>

        <div className="stat-box">
          <h2>128</h2>
          <p>Buts inscrits</p>
        </div>

        <div className="stat-box">
          <h2>85</h2>
          <p>Passes décisives</p>
        </div>

        <div className="stat-box">
          <h2>49</h2>
          <p>Sélections avec le Brésil</p>
        </div>

        <div className="stat-box">
          <h2>34</h2>
          <p>Buts en Ligue des Champions</p>
        </div>

        <div className="stat-box">
          <h2>16</h2>
          <p>Trophées remportés</p>
        </div>
      </section>

      <section className="highlights">
        <h2>Moments marquants</h2>

        <div className="highlight-card">
          <p>⚽ But victorieux en finale de Ligue des Champions 2022 contre Liverpool.</p>
        </div>

        <div className="highlight-card">
          <p>🏆 Vainqueur du trophée FIFA The Best 2024.</p>
        </div>

        <div className="highlight-card">
          <p>🔥 Premier Brésilien à réussir un triplé contre le FC Barcelone avec le Real Madrid.</p>
        </div>
      </section>
    </main>
  );
}