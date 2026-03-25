import { useState } from "react";
import { personagens } from "../data/spidermanData";

export default function Personagens() {
  const [ativo, setAtivo] = useState(0);
  const p = personagens[ativo];

  return (
    <section style={{ background: "#0a0a0a", padding: "5rem 3rem 4rem", borderTop: "1px solid #1a1a1a" }}>
      <p style={{ color: "#D01F2F", fontSize: "0.75rem", letterSpacing: "5px", fontWeight: 700, marginBottom: "0.5rem" }}>
        UNIVERSO SPIDER-MAN
      </p>
      <h2 style={{
        fontFamily: "'Bebas Neue', cursive",
        fontSize: "clamp(3rem, 7vw, 7rem)",
        letterSpacing: "2px", lineHeight: 0.9,
        color: "white", marginBottom: "3rem",
      }}>
        PERSONAGENS
      </h2>

      <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
        {/* Lista lateral */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", minWidth: "200px" }}>
          {personagens.map((per, i) => (
            <button key={per.id} onClick={() => setAtivo(i)} style={{
              background: "transparent",
              border: `1px solid ${ativo === i ? "#D01F2F" : "#1a1a1a"}`,
              color: ativo === i ? "white" : "#444",
              padding: "0.8rem 1.5rem",
              textAlign: "left",
              cursor: "pointer",
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "1rem", letterSpacing: "3px",
              borderLeft: `3px solid ${ativo === i ? "#D01F2F" : "transparent"}`,
              transition: "all 0.2s",
            }}>
              {per.emoji} {per.nome}
            </button>
          ))}
        </div>

        {/* Card de destaque */}
        <div style={{
          flex: 1, minWidth: "280px",
          background: "#111",
          border: "1px solid #1a1a1a",
          padding: "2.5rem",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Fundo decorativo */}
          <div style={{
            position: "absolute", right: "-2rem", top: "-2rem",
            fontSize: "12rem", opacity: 0.04,
            lineHeight: 1, userSelect: "none",
          }}>
            {p.emoji}
          </div>

          <p style={{ color: "#D01F2F", fontSize: "0.7rem", letterSpacing: "5px", fontWeight: 700, marginBottom: "0.5rem" }}>
            {p.alter.toUpperCase()}
          </p>
          <h3 style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "white", letterSpacing: "3px",
            lineHeight: 1, marginBottom: "1.5rem",
          }}>
            {p.nome}
          </h3>
          <p style={{ color: "#888", lineHeight: 1.8, fontSize: "0.9rem", maxWidth: "400px" }}>
            {p.desc}
          </p>

          <div style={{
            marginTop: "2rem",
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            borderTop: "1px solid #1a1a1a", paddingTop: "1.5rem",
            width: "100%",
          }}>
            <span style={{ fontSize: "2rem" }}>{p.emoji}</span>
            <span style={{ color: "#333", fontFamily: "'Bebas Neue', cursive", letterSpacing: "3px", fontSize: "0.8rem" }}>
              SPIDER-MAN UNIVERSE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
