import { useState } from "react";
import { filmes } from "../data/spidermanData";

export default function Filmes() {
  const [filtro, setFiltro] = useState("Todos");
  const [modal, setModal] = useState(null);

  const trilogias = ["Todos", ...new Set(filmes.map(f => f.trilogia))];
  const lista = filtro === "Todos" ? filmes : filmes.filter(f => f.trilogia === filtro);

  return (
    <section style={{ background: "#0a0a0a", padding: "5rem 0 4rem" }}>

      {/* Header */}
      <div style={{ padding: "0 3rem 3rem" }}>
        <p style={{ color: "#D01F2F", fontSize: "0.75rem", letterSpacing: "5px", fontWeight: 700, marginBottom: "0.5rem" }}>
          MARVEL CINEMATIC
        </p>
        <h2 style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: "clamp(3rem, 7vw, 7rem)",
          letterSpacing: "2px", lineHeight: 0.9,
          color: "white",
        }}>
          FILMES
        </h2>
      </div>

      {/* Filtros */}
      <div style={{ padding: "0 3rem 2.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {trilogias.map(t => (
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

      {/* Grid */}
      <div style={{
        padding: "0 3rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "1.5rem",
      }}>
        {lista.map(filme => (
          <CardFilme key={filme.id} filme={filme} onClick={() => setModal(filme)} />
        ))}
      </div>

      {modal && <Modal item={modal} tipo="filme" onFechar={() => setModal(null)} />}
    </section>
  );
}

function CardFilme({ filme, onClick }) {
  const [hov, setHov] = useState(false);
  const [err, setErr] = useState(false);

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
      {/* Poster */}
      {!err ? (
        <img src={filme.poster} alt={filme.titulo}
          onError={() => setErr(true)}
          style={{ width: "100%", height: "270px", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div style={{
          width: "100%", height: "270px",
          background: "linear-gradient(160deg, #1a0000, #0a0a1a)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "0.5rem",
        }}>
          <span style={{ fontSize: "3rem" }}>🕷️</span>
          <span style={{ color: "#D01F2F", fontFamily: "'Bebas Neue', cursive", fontSize: "0.8rem", letterSpacing: "2px", textAlign: "center", padding: "0 0.5rem" }}>
            {filme.titulo}
          </span>
        </div>
      )}

      {/* Overlay no hover */}
      {hov && (
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
          display: "flex", flexDirection: "column", justifyContent: "flex-end",
          padding: "1rem",
        }}>
          <p style={{ color: "white", fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", letterSpacing: "2px" }}>{filme.titulo}</p>
          <p style={{ color: "#D01F2F", fontSize: "0.75rem", letterSpacing: "2px" }}>{filme.ano} • {filme.ator}</p>
        </div>
      )}

      {/* Nota */}
      <div style={{
        position: "absolute", top: 8, right: 8,
        background: "rgba(0,0,0,0.85)",
        color: "#f5c518", fontSize: "0.75rem", fontWeight: 700,
        padding: "2px 6px", borderRadius: "1px",
      }}>
        ★ {filme.nota}
      </div>

      {/* Tag trilogia */}
      <div style={{
        position: "absolute", top: 8, left: 8,
        background: "#D01F2F",
        color: "white", fontSize: "0.6rem", fontWeight: 700,
        padding: "2px 6px", borderRadius: "1px", letterSpacing: "1px",
      }}>
        {filme.trilogia.toUpperCase()}
      </div>
    </div>
  );
}

// Modal reutilizável (importado em HQs também)
export function Modal({ item, tipo, onFechar }) {
  const [err, setErr] = useState(false);

  return (
    <div onClick={onFechar} style={{
      position: "fixed", inset: 0,
      background: "rgba(0,0,0,0.92)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#111", borderRadius: "2px",
        maxWidth: "640px", width: "100%",
        border: "1px solid #222",
        overflow: "hidden",
        boxShadow: "0 40px 80px rgba(0,0,0,0.9)",
      }}>
        <div style={{ display: "flex", gap: 0 }}>
          {/* Imagem lateral */}
          <div style={{ flexShrink: 0, width: "160px" }}>
            {!err ? (
              <img src={tipo === "filme" ? item.poster : item.capa}
                alt={item.titulo}
                onError={() => setErr(true)}
                style={{ width: "160px", height: "240px", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div style={{ width: "160px", height: "240px", background: "#1a0000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>
                {tipo === "filme" ? "🎬" : "📚"}
              </div>
            )}
          </div>

          {/* Conteúdo */}
          <div style={{ padding: "1.5rem", flex: 1 }}>
            <p style={{ color: "#D01F2F", fontSize: "0.65rem", letterSpacing: "4px", fontWeight: 700, marginBottom: "0.4rem" }}>
              {tipo === "filme" ? item.trilogia?.toUpperCase() : item.tag?.toUpperCase()}
            </p>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.8rem", color: "white", letterSpacing: "2px", lineHeight: 1.1, marginBottom: "0.8rem" }}>
              {item.titulo}
            </h2>
            <p style={{ color: "#555", fontSize: "0.78rem", marginBottom: "1rem" }}>
              {item.ano} • {tipo === "filme" ? `Dir. ${item.diretor}` : item.editora}
            </p>
            <p style={{ color: "#aaa", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1rem" }}>
              {item.sinopse || item.descricao}
            </p>
            {tipo === "filme" && (
              <p style={{ color: "#555", fontSize: "0.78rem" }}>
                🎭 {item.ator} &nbsp;·&nbsp; ★ <span style={{ color: "#f5c518" }}>{item.nota}</span>/10
              </p>
            )}
            {tipo === "hq" && (
              <p style={{ color: "#555", fontSize: "0.78rem" }}>✏️ {item.autor}</p>
            )}
          </div>
        </div>

        <button onClick={onFechar} style={{
          width: "100%", padding: "0.9rem",
          background: "#D01F2F", border: "none",
          color: "white", fontFamily: "'Bebas Neue', cursive",
          fontSize: "0.9rem", letterSpacing: "5px",
          cursor: "pointer",
        }}>FECHAR</button>
      </div>
    </div>
  );
}
