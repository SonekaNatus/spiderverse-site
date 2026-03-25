import { useState, useEffect } from "react";

const atores = ["TOM HOLLAND", "TOBEY MAGUIRE", "ANDREW GARFIELD", "MILES MORALES"];

export default function Hero({ onNavClick }) {
  const [atorIdx, setAtorIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  // Rotaciona os atores a cada 2.5s com fade
  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setAtorIdx(i => (i + 1) % atores.length);
        setVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1.5rem 3rem",
      }}>
        {/* Gêneros */}
        <div style={{ display: "flex", gap: "2rem" }}>
          {["AÇÃO", "SCI-FI", "COMEDY"].map(g => (
            <span key={g} style={{ color: "#666", fontSize: "0.75rem", letterSpacing: "3px", fontWeight: 700, cursor: "pointer" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "#666"}
            >{g}</span>
          ))}
        </div>

        {/* Logo central */}
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", letterSpacing: "6px", color: "white" }}>
          🕷 SPIDER-MAN
        </div>

        {/* Nav direita */}
        <div style={{ display: "flex", gap: "2rem" }}>
          {[
            { id: "filmes", label: "FILMES" },
            { id: "hqs", label: "HQs" },
            { id: "personagens", label: "PERSONAGENS" },
          ].map(item => (
            <span key={item.id}
              onClick={() => onNavClick(item.id)}
              style={{ color: "#666", fontSize: "0.75rem", letterSpacing: "3px", fontWeight: 700, cursor: "pointer" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "#666"}
            >{item.label}</span>
          ))}
        </div>
      </nav>

      {/* ── ATORES ROTANDO (topo) ── */}
      <div style={{
        position: "absolute", top: "12%", left: 0, right: 0,
        display: "flex", justifyContent: "space-around",
        padding: "0 6rem", zIndex: 10,
      }}>
        {atores.map((a, i) => (
          <span key={a} style={{
            fontFamily: "'Bebas Neue', cursive",
            fontSize: "clamp(0.9rem, 1.5vw, 1.2rem)",
            letterSpacing: "4px",
            color: i === atorIdx ? "#fff" : "#333",
            transition: "color 0.4s ease",
          }}>{a}</span>
        ))}
      </div>

      {/* ── CÍRCULO VERMELHO GIGANTE ── */}
      <div style={{
        position: "absolute",
        width: "clamp(400px, 60vw, 800px)",
        height: "clamp(400px, 60vw, 800px)",
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%, #c0392b 0%, #8B0000 60%, #3d0000 100%)",
        top: "50%", left: "50%",
        transform: "translate(-50%, -48%)",
        zIndex: 1,
        boxShadow: "0 0 120px rgba(200,30,30,0.4), inset 0 0 60px rgba(0,0,0,0.3)",
      }} />

      {/* ── TÍTULO SPIDER-MAN (sobreposto ao círculo) ── */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -54%)",
        zIndex: 3, textAlign: "center",
        width: "100%",
      }}>
        <h1 style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: "clamp(5rem, 16vw, 18rem)",
          letterSpacing: "-2px",
          lineHeight: 0.85,
          color: "white",
          textShadow: "0 4px 30px rgba(0,0,0,0.8)",
          userSelect: "none",
        }}>
          SPIDER<br />MAN
        </h1>
      </div>

      {/* ── SPIDER-MAN IMAGE (frente do círculo) ── */}
      <div style={{
        position: "absolute",
        bottom: 0, left: "50%",
        transform: "translateX(-50%)",
        zIndex: 4,
        width: "clamp(300px, 45vw, 650px)",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}>
        <img
          src="https://i.pinimg.com/originals/5e/0c/9c/5e0c9c8b8e6e6e8e8e8e8e8e8e8e8e8e.png"
          alt="Spider-Man"
          style={{ width: "100%", objectFit: "contain", filter: "drop-shadow(0 -20px 60px rgba(200,30,30,0.5))" }}
          onError={e => {
            // Fallback: emoji gigante
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "block";
          }}
        />
        {/* Fallback visual */}
        <div style={{
          display: "none",
          fontSize: "clamp(8rem, 20vw, 24rem)",
          lineHeight: 1,
          filter: "drop-shadow(0 0 40px rgba(200,30,30,0.6))",
          paddingBottom: "2rem",
        }}>
          🕷️
        </div>
      </div>

      {/* ── TEXTO INFERIOR ── */}
      <div style={{
        position: "absolute",
        bottom: "8%", left: "50%",
        transform: "translateX(-50%)",
        zIndex: 5, textAlign: "center",
        width: "min(600px, 90vw)",
      }}>
        <p style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: "clamp(0.8rem, 1.5vw, 1rem)",
          letterSpacing: "4px",
          color: "#D01F2F",
          marginBottom: "0.5rem",
        }}>
          THE ULTIMATE SPIDER-MAN STORY
        </p>
        <p style={{
          fontSize: "clamp(0.7rem, 1vw, 0.85rem)",
          color: "#555",
          lineHeight: 1.6,
          letterSpacing: "1px",
          marginBottom: "2rem",
          fontWeight: 300,
        }}>
          WHEN A MULTIVERSE THREAT ARISES, PETER PARKER MUST JOIN FORCES WITH
          FAMILIAR ALLIES TO FACE HIS GREATEST CHALLENGE.
        </p>

        {/* Botões */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", alignItems: "center" }}>
          <button
            onClick={() => onNavClick("filmes")}
            style={{
              padding: "0.8rem 2.5rem",
              background: "#D01F2F",
              border: "none", color: "white",
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "1rem", letterSpacing: "4px",
              cursor: "pointer", borderRadius: "2px",
              display: "flex", alignItems: "center", gap: "0.5rem",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#ff2233"}
            onMouseLeave={e => e.currentTarget.style.background = "#D01F2F"}
          >
            ▶ READ NOW
          </button>
          <button
            onClick={() => onNavClick("personagens")}
            style={{
              padding: "0.8rem 2.5rem",
              background: "transparent",
              border: "1px solid #333", color: "#888",
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "1rem", letterSpacing: "4px",
              cursor: "pointer", borderRadius: "2px",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#888"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#888"; }}
          >
            MORE INFO
          </button>
        </div>
      </div>

      {/* ── ÍCONES DE SPIDER-MAN (fileira de emojis) ── */}
      <div style={{
        position: "absolute", bottom: "3%", left: 0, right: 0,
        display: "flex", justifyContent: "center", gap: "0.8rem",
        zIndex: 5, flexWrap: "wrap", padding: "0 2rem",
      }}>
        {Array(12).fill("🕷️").map((_, i) => (
          <span key={i} style={{ fontSize: "1.2rem", opacity: 0.3 + (i % 3) * 0.15 }}>🕷️</span>
        ))}
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <div style={{
        position: "absolute", right: "2rem", top: "50%",
        transform: "translateY(-50%) rotate(90deg)",
        zIndex: 10,
        fontSize: "0.65rem", letterSpacing: "4px", color: "#333",
        fontWeight: 700,
      }}>
        SCROLL DOWN ↓
      </div>
    </section>
  );
}
