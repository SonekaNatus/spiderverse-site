import { useState } from "react";
import Hero from "./components/Hero";
import Filmes from "./components/Filmes";
import HQs from "./components/HQs";
import Personagens from "./components/Personagens";
import "./index.css";

export default function App() {
  const [secao, setSecao] = useState("hero");

  // Ao clicar na nav, scroll para a seção ou abre direto
  const handleNav = (id) => {
    setSecao(id);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <div>
      <Hero onNavClick={handleNav} />

      <div id="filmes"><Filmes /></div>
      <div id="hqs"><HQs /></div>
      <div id="personagens"><Personagens /></div>

      {/* Footer */}
      <footer style={{
        background: "#0a0a0a", borderTop: "1px solid #1a1a1a",
        padding: "2rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: "1rem",
      }}>
        <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", letterSpacing: "6px", color: "#D01F2F" }}>
          🕷 SPIDER-MAN
        </span>
        <span style={{ color: "#333", fontSize: "0.75rem", letterSpacing: "2px" }}>
          © MARVEL COMICS · FAN SITE
        </span>
      </footer>
    </div>
  );
}
