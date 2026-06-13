import Image from "next/image";

export default function Parcours() {
  return (
    <main className="parcours">
      <section className="parcours-hero">
        <h1>Le Parcours de Vinícius Júnior</h1>
        <p>
          De São Gonçalo aux plus grands stades du monde.
        </p>
      </section>

      <section className="story">
        <div className="story-image">
          <Image
            src="/images/enfance.jpg"
            alt="Enfance de Vinicius"
            width={600}
            height={400}
          />
        </div>

        <div className="story-text">
          <h2>Les débuts au Brésil</h2>

          <p>
            Né à São Gonçalo au Brésil, Vinícius Júnior grandit avec
            une passion immense pour le football. Très jeune, il
            impressionne par sa vitesse, sa technique et son audace.
          </p>
        </div>
      </section>

      <section className="story reverse">
        <div className="story-image">
          <Image
            src="/images/flamengo.jpg"
            alt="Flamengo"
            width={600}
            height={400}
          />
        </div>

        <div className="story-text">
          <h2>L'éclosion à Flamengo</h2>

          <p>
            Au centre de formation de Flamengo, Vinícius devient
            rapidement l'un des plus grands espoirs du football
            brésilien.
          </p>
        </div>
      </section>

      <section className="story">
        <div className="story-image">
          <Image
            src="/images/real-madrid.jpg"
            alt="Real Madrid"
            width={600}
            height={400}
          />
        </div>

        <div className="story-text">
          <h2>La conquête de l'Europe</h2>

          <p>
            Après son transfert au Real Madrid, Vinícius doit
            s'adapter à un nouveau championnat et à une pression
            énorme. Grâce à son travail, il devient l'un des
            meilleurs joueurs du monde.
          </p>
        </div>
      </section>

      <section className="success">
        <h2>Du rêve à la gloire</h2>

        <p>
          Son parcours est un exemple de persévérance. Parti de rien,
          il est devenu une star mondiale du football.
        </p>
      </section>
    </main>
  );
}