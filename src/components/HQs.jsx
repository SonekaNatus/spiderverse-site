import { useState } from "react";
import { hqs } from "../data/spidermanData";
import { Modal } from "./Filmes";

export default function HQs() {
  const [filtro, setFiltro] = useState("Todas");
  const [modal, setModal] = useState(null);

  const tags = ["Todas", ...new Set(hqs.map(h => h.tag))];
  const lista = filtro === "Todas" ? hqs : hqs.filter(h => h.tag === filtro);

  return (
    <section style={{ background: "#0d0d0d", padding: "5rem 0 4rem", borderTop: "1px solid #1a1a1a" }}>

      <div style={{ padding: "0 3rem 3rem" }}>
        <p style={{ color: "#D01F2F", fontSize: "0.75rem", letterSpacing: "5px", fontWeight: 700, marginBottom: "0.5rem" }}>
          MARVEL COMICS
        </p>
        <h2 style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: "clamp(3rem, 7vw, 7rem)",
          letterSpacing: "2px", lineHeight: 0.9, color: "white",
        }}>
          HISTÓRIAS EM<br />QUADRINHOS
        </h2>
      </div>

      <div style={{ padding: "0 3rem 2.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {tags.map(t => (
          <button key={t} onClick={() => setFiltro(t)} style={{
            padding: "0.4rem 1.2rem",
            background: filtro === t ? "#D01F2F" : "transparent",
            border: `1px solid ${filtro === t ? "#D01F2F" : "#333"}`,
            color: filtro === t ? "white" : "#555",
            fontFamily: "'Bebas Neue', cursive",
            fontSize: "0.85rem", letterSpacing: "3px",
            cursor: "pointer", borderRadius: "1px",
          }}>{t}</button>
        ))}
      </div>

      <div style={{
        padding: "0 3rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "1.5rem",
      }}>
        {lista.map(hq => (
          <CardHQ key={hq.id} hq={hq} onClick={() => setModal(hq)} />
        ))}
      </div>

      {modal && <Modal item={modal} tipo="hq" onFechar={() => setModal(null)} />}
    </section>
  );
}

function CardHQ({ hq, onClick }) {
  const [hov, setHov] = useState(false);
  const [err, setErr] = useState(false);

  const coresTags = { "Clássico": "#8B4513", "Icônico": "#6b2d8b", "Must Read": "#D01F2F", "Essencial": "#1a6b1a", "Moderno": "#1a5a8a" };

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        cursor: "pointer", position: "relative",
        borderRadius: "2px", overflow: "hidden",
        border: `1px solid ${hov ? "#D01F2F" : "#1a1a1a"}`,
        transform: hov ? "scale(1.03)" : "scale(1)",
        transition: "all 0.25s ease",
        boxShadow: hov ? "0 20px 40px rgba(0,0,0,0.8)" : "none",
      }}
    >
      {!err ? (
        <img src={hq.capa} alt={hq.titulo}
          onError={() => setErr(true)}
          style={{ width: "100%", height: "270px", objectFit: "cover", objectPosition: "top", display: "block" }}
        />
      ) : (
        <div style={{
          width: "100%", height: "270px",
          background: "linear-gradient(160deg, #1a0000, #0a0a1a)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "0.5rem",
        }}>
          <span style={{ fontSize: "3rem" }}>📚</span>
          <span style={{ color: "#D01F2F", fontFamily: "'Bebas Neue', cursive", fontSize: "0.8rem", letterSpacing: "2px", textAlign: "center", padding: "0 0.5rem" }}>
            {hq.titulo}
          </span>
        </div>
      )}

      {hov && (
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
          display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "1rem",
        }}>
          <p style={{ color: "white", fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "2px", lineHeight: 1.2 }}>{hq.titulo}</p>
          <p style={{ color: "#D01F2F", fontSize: "0.7rem", letterSpacing: "2px", marginTop: "0.2rem" }}>{hq.ano}</p>
        </div>
      )}

      <div style={{
        position: "absolute", top: 8, right: 8,
        background: "#D01F2F", color: "white",
        fontSize: "0.6rem", fontWeight: 700,
        padding: "2px 6px", borderRadius: "1px", letterSpacing: "1px",
      }}>
        {hq.ano}
      </div>

      <div style={{
        position: "absolute", top: 8, left: 8,
        background: coresTags[hq.tag] || "#333",
        color: "white", fontSize: "0.6rem", fontWeight: 700,
        padding: "2px 6px", borderRadius: "1px", letterSpacing: "1px",
      }}>
        {hq.tag.toUpperCase()}
      </div>
    </div>
  );
}
