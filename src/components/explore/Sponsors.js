"use client";

import styles from "../../app/explore/explore.module.css";

export default function Sponsors() {
  const partners = {
    title: [
      { name: "ISRO", role: "Co-Pilot Core", logo: "🛰️", glowColor: "var(--space-cyan)" },
      { name: "DRDO", role: "Defense Tech Core", logo: "🛡️", glowColor: "var(--space-pink)" },
    ],
    associate: [
      { name: "Boeing", role: "Stellar Propulsion", logo: "✈️", glowColor: "var(--space-purple)" },
      { name: "Lockheed Martin", role: "Orbit Design Partner", logo: "🚀", glowColor: "var(--space-blue)" },
      { name: "Airbus Aerospace", role: "Structural Dynamics", logo: "🛸", glowColor: "var(--space-cyan)" },
    ],
    tech: [
      { name: "Google Cloud", role: "Cosmic Computation Partner", logo: "☁️", glowColor: "var(--space-blue)" },
      { name: "GitHub", role: "Open Source Universe", logo: "🐙", glowColor: "#ffffff" },
      { name: "Ansys Simulation", role: "Thermal Fluid Dynamics", logo: "🌀", glowColor: "var(--space-pink)" },
    ],
  };

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>Our Sponsors</h2>

      {/* Title Sponsors */}
      <h3
        className="heading-space"
        style={{
          fontSize: "1.2rem",
          color: "var(--space-cyan)",
          textAlign: "center",
          letterSpacing: "3px",
          marginBottom: "30px",
        }}
      >
        Core Mission Command (Title)
      </h3>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
          marginBottom: "60px",
        }}
      >
        {partners.title.map((p, idx) => (
          <div
            key={idx}
            className="glass"
            style={{
              padding: "40px 60px",
              textAlign: "center",
              minWidth: "260px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "15px",
              boxShadow: `0 0 20px ${p.glowColor}15`,
              border: `1.5px solid ${p.glowColor}25`,
            }}
          >
            <span style={{ fontSize: "3.5rem" }}>{p.logo}</span>
            <div
              className="heading-space text-glow"
              style={{
                fontSize: "2rem",
                fontWeight: "800",
                color: "#ffffff",
                letterSpacing: "2px",
              }}
            >
              {p.name}
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "rgba(243, 243, 247, 0.6)",
              }}
            >
              {p.role}
            </div>
          </div>
        ))}
      </div>

      {/* Associate Sponsors */}
      <h3
        className="heading-space"
        style={{
          fontSize: "1.1rem",
          color: "var(--space-pink)",
          textAlign: "center",
          letterSpacing: "3px",
          marginBottom: "30px",
        }}
      >
        Propulsion Crew (Associates)
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "30px",
          marginBottom: "60px",
        }}
      >
        {partners.associate.map((p, idx) => (
          <div
            key={idx}
            className="glass"
            style={{
              padding: "30px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              boxShadow: `0 0 15px ${p.glowColor}10`,
            }}
          >
            <span style={{ fontSize: "2.5rem" }}>{p.logo}</span>
            <div
              className="heading-space"
              style={{
                fontSize: "1.3rem",
                fontWeight: "700",
                color: "#ffffff",
                letterSpacing: "1px",
              }}
            >
              {p.name}
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "rgba(243, 243, 247, 0.5)",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              {p.role}
            </div>
          </div>
        ))}
      </div>

      {/* Tech Sponsors */}
      <h3
        className="heading-space"
        style={{
          fontSize: "1.1rem",
          color: "var(--space-purple)",
          textAlign: "center",
          letterSpacing: "3px",
          marginBottom: "30px",
        }}
      >
        Comms & Compute Systems (Technology)
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "30px",
        }}
      >
        {partners.tech.map((p, idx) => (
          <div
            key={idx}
            className="glass"
            style={{
              padding: "30px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              boxShadow: `0 0 15px ${p.glowColor}10`,
            }}
          >
            <span style={{ fontSize: "2.5rem" }}>{p.logo}</span>
            <div
              className="heading-space"
              style={{
                fontSize: "1.3rem",
                fontWeight: "700",
                color: "#ffffff",
                letterSpacing: "1px",
              }}
            >
              {p.name}
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "rgba(243, 243, 247, 0.5)",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              {p.role}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
