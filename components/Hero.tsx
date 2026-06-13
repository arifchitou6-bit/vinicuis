import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>VINÍCIUS JÚNIOR</h1>

        <p>
          Du jeune talent de São Gonçalo à l'une des plus grandes stars du football mondial.
        </p>

        <Link href="/parcours" className="hero-btn">
          Découvrir son histoire →
        </Link>
      </div>
    </section>
  );
}