import { useEffect, useState } from "react";
// Dynamically importing the logo asset
import logo from "./assets/logos/logo.png"; 

export default function App() {
  const [stage, setStage] = useState("loading");

  useEffect(() => {
    const exitTimeout = setTimeout(() => setStage("exiting"), 2200);
    const readyTimeout = setTimeout(() => setStage("ready"), 2800);

    return () => {
      clearTimeout(exitTimeout);
      clearTimeout(readyTimeout);
    };
  }, []);

  return (
    <div style={{ background: "#050505", minHeight: "100vh", width: "100%", overflowX: "hidden", margin: 0, padding: 0 }}>
      {/* Absolute CSS Reset & Animation Engine */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&family=Montserrat:wght@200;300;400;500;600&display=swap');
        
        /* Overrides Vite default template layout squeezes */
        #root {
          width: 100% !important;
          max-width: none !important;
          margin: 0 !important;
          padding: 0 !important;
          text-align: left !important;
        }

        body {
          margin: 0 !important;
          padding: 0 !important;
          background: #050505 !important;
          -webkit-font-smoothing: antialiased;
        }

        /* Fluid Entrance Keyframes */
        @keyframes cinematicReveal {
          0% { opacity: 0; transform: scale(0.97); }
          100% { opacity: 1; transform: scale(1); }
        }

        /* Navigation Micro-animations */
        .nav-item {
          position: relative;
          color: rgba(255, 255, 255, 0.4);
          transition: color 0.4s ease;
          cursor: pointer;
        }
        .nav-item:hover { color: #ffffff !important; }
        .nav-item::after {
          content: ''; position: absolute; width: 100%; transform: scaleX(0);
          height: 1px; bottom: -4px; left: 0; background-color: #d4af37;
          transform-origin: bottom right; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-item:hover::after { transform: scaleX(1); transform-origin: bottom left; }

        /* Smooth Interactive Action Inputs */
        .premium-input-field::placeholder {
          color: rgba(255, 255, 255, 0.2);
        }

        .premium-btn {
          background: linear-gradient(135deg, #e5c158 0%, #bfa14a 100%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
          cursor: pointer;
        }
        .premium-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
        }
      `}} />

      {/* 1. CINEMATIC INTRO SCREEN */}
      {stage !== "ready" && (
        <div style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          background: "#050505",
          zIndex: 99999,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          boxSizing: "border-box",
          opacity: stage === "exiting" ? 0 : 1,
          transform: stage === "exiting" ? "scale(1.01)" : "scale(1)",
          transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          willChange: "opacity, transform",
          pointerEvents: stage === "exiting" ? "none" : "all"
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            animation: "cinematicReveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards"
          }}>
            <img
              src={logo}
              alt="The Baddie Theory"
              style={{
                width: "200px",
                height: "auto",
                display: "block",
                mixBlendMode: "screen" // Removes dark background in loader
              }}
            />
            <p style={{
              margin: 0,
              marginTop: "24px",
              color: "#d4af37",
              fontSize: "11px",
              fontWeight: "400",
              letterSpacing: "8px",
              fontFamily: "'Montserrat', sans-serif",
              opacity: 0.8
            }}>
              FASHION • CULTURE • COMMUNITY
            </p>
          </div>
        </div>
      )}

      {/* 2. MAIN APP LANDING SITE */}
      <div style={{
        color: "#ffffff",
        minHeight: "100vh",
        fontFamily: "'Montserrat', sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        opacity: stage === "ready" ? 1 : 0,
        transform: stage === "ready" ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)"
      }}>
        
        {/* Luxury Atmospheric Backdrop Lighting */}
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "1400px", height: "750px", background: "radial-gradient(circle, rgba(212,175,55,0.05) 0%, rgba(0,0,0,0) 70%)", pointerEvents: "none" }} />

        {/* Global Structural Navbar */}
        <header style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "50px 6%" }}>
          <h1 style={{ color: "#ffffff", letterSpacing: "6px", fontSize: "14px", fontWeight: "400", margin: 0, fontFamily: "'Cinzel', serif" }}>
            THE BADDIE THEORY
          </h1>
          <div style={{ display: "flex", gap: "35px", fontSize: "10px", letterSpacing: "2.5px" }}>
            <span className="nav-item">INSTAGRAM</span>
            <span className="nav-item">TIKTOK</span>
            <span className="nav-item">PINTEREST</span>
          </div>
        </header>

        {/* Center Main Interface Stack */}
        <main style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 24px", flexGrow: 1, justifyContent: "center" }}>
          
          {/* THE EMBEDDED MAIN LOGO: Now with blending mask to drop out the square box */}
          <img
            src={logo}
            alt="The Baddie Theory Emblem"
            style={{
              width: "160px",
              height: "auto",
              marginBottom: "25px",
              display: "block",
              mixBlendMode: "screen", // CRITICAL: This instantly deletes the dark square background texture
              filter: "contrast(1.05) brightness(1.05)" // Makes the clean gold pop sharply
            }}
          />

          {/* Subtitle Content Badge */}
          <div style={{
            border: "1px solid rgba(212,175,55,0.15)",
            padding: "8px 22px",
            borderRadius: "999px",
            marginBottom: "25px",
            color: "#e5c158",
            letterSpacing: "4px",
            fontSize: "9px",
            fontWeight: "500",
            background: "rgba(255,255,255,0.01)"
          }}>
            NEXT GENERATION FASHION PLATFORM
          </div>

          {/* Epic Main Heading Title */}
          <h2 style={{
            fontSize: "calc(34px + 4.5vw)",
            lineHeight: "1.1",
            margin: 0,
            background: "linear-gradient(180deg, #ffffff 40%, #bfa14a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "16px",
            fontFamily: "'Cinzel', serif",
            fontWeight: "400"
          }}>
            COMING SOON
          </h2>

          {/* Descriptive Copy Text */}
          <p style={{
            maxWidth: "540px",
            marginTop: "28px",
            color: "#86868b",
            lineHeight: "1.9",
            fontSize: "15px",
            fontWeight: "300",
            letterSpacing: "0.5px"
          }}>
            Building an avant-garde digital space where luxury fashion converges with street culture and unapologetic identity.
          </p>

          {/* Integrated Luxury Pill Entry Deck */}
          <div style={{
            marginTop: "50px",
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "500px",
            background: "rgba(15, 15, 15, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            borderRadius: "999px",
            padding: "5px 5px 5px 22px",
            boxSizing: "border-box",
            backdropFilter: "blur(20px)"
          }}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="premium-input-field"
              style={{
                flex: 1,
                background: "none",
                border: "none",
                color: "#ffffff",
                fontSize: "14px",
                outline: "none",
                fontFamily: "'Montserrat', sans-serif",
                paddingRight: "10px"
              }}
            />
            <button className="premium-btn" style={{
              padding: "15px 32px",
              borderRadius: "999px",
              border: "none",
              color: "#050505",
              fontWeight: "600",
              fontSize: "11px",
              letterSpacing: "2px",
              fontFamily: "'Montserrat', sans-serif"
            }}>
              NOTIFY ME
            </button>
          </div>

        </main>

        {/* Framing Footer Architecture */}
        <footer style={{ position: "relative", zIndex: 10, padding: "45px 6%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ margin: 0, color: "#3a3a3c", letterSpacing: "5px", fontSize: "9px", fontWeight: "600" }}>
            EST. 2026
          </p>
          <p style={{ margin: 0, color: "#3a3a3c", letterSpacing: "5px", fontSize: "9px", fontWeight: "600" }}>
            LAUNCHING WORLDWIDE
          </p>
        </footer>

      </div>
    </div>
  );
}