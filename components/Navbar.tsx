"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2>VINÍCIUS JR</h2>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {open && (
        <ul className="menu">
          <li><Link href="/">Accueil</Link></li>
          <li><Link href="/parcours">Parcours</Link></li>
          <li><Link href="/palmares">Palmarès</Link></li>
          <li><Link href="/statistiques">Statistiques</Link></li>
        </ul>
      )}
    </nav>
  );
}