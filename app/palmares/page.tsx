import Image from "next/image";

export default function Palmares() {
  return (
    <main className="palmares">
      <section className="palmares-hero">
        <h1>Palmarès & Récompenses</h1>
        <p>
          Les trophées et distinctions qui ont marqué la carrière de
          Vinícius Júnior.
        </p>
      </section>

      <section className="trophies">
        <div className="trophy-card">
          <h2>🏆 Ligue des Champions</h2>
          <p>Champion d'Europe avec le Real Madrid.</p>
        </div>

        <div className="trophy-card">
          <h2>🏆 Liga</h2>
          <p>Champion d'Espagne avec le Real Madrid.</p>
        </div>

        <div className="trophy-card">
          <h2>🏆 Supercoupe d'Espagne</h2>
          <p>Plusieurs titres remportés.</p>
        </div>

        <div className="trophy-card">
          <h2>🏆 Coupe du Monde des Clubs</h2>
          <p>Champion du monde avec son club.</p>
        </div>
      </section>

      <section className="fifa-best">
        <Image
          src="/images/fifa-best.jpg"
          alt="FIFA The Best"
          width={900}
          height={500}
        />

        <div className="fifa-content">
          <h2>FIFA The Best</h2>

          <p>
            Après des années de travail, de persévérance et de
            performances exceptionnelles, Vinícius Júnior s'est imposé
            parmi les meilleurs joueurs de sa génération.
          </p>
        </div>
      </section>
    </main>
  );
}