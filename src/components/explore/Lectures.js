"use client";

import styles from "../../app/explore/explore.module.css";

export default function Lectures() {
  const lectures = [
    {
      speaker: "Dr. K. Sivan",
      designation: "Former Chairman, ISRO",
      topic: "The Future of Indian Space Exploration & Gaganyaan",
      time: "Day 1, 14:00 IST",
      avatar: "👨‍🚀",
      description:
        "Learn about ISRO's milestone human spaceflight mission, Gaganyaan, its technical challenges, space habitat life support design, and India's plans for establishing an indigenous space station (BHARATIYA ANTARIKSHA STATION) by 2035.",
    },
    {
      speaker: "Dr. Mylswamy Annadurai",
      designation: "Former Director, U.R. Rao Satellite Centre (Moon Man of India)",
      topic: "India's Footprints on Lunar Soil: Chandrayaan Odyssey",
      time: "Day 2, 11:00 IST",
      avatar: "📡",
      description:
        "An in-depth retrospective of the engineering triumphs of Chandrayaan-1 and 2, the scientific breakthrough of detecting water molecules on the Moon, and the operational blueprint that led to the historical landing of Chandrayaan-3.",
    },
    {
      speaker: "Dr. Ritu Karidhal Srivastava",
      designation: "Mission Director, Chandrayaan-2 & Deputy Operations Director, MOM",
      topic: "Mangalyaan: Orchestrating the Mars Orbiter Mission",
      time: "Day 2, 16:30 IST",
      avatar: "☄️",
      description:
        "A fascinating talk detailing the trajectory constraints, autonomous system design, and fuel optimization strategies that enabled India to successfully insert a spacecraft into Martian orbit on its very first attempt.",
    },
    {
      speaker: "Dr. A. S. Kiran Kumar",
      designation: "Former Chairman, ISRO",
      topic: "Deep Space Networks and Interplanetary Communication",
      time: "Day 3, 10:30 IST",
      avatar: "🌌",
      description:
        "Exploring the telemetry, tracking, and command structures involved in guiding spacecraft millions of kilometers away, the mechanics of the Indian Deep Space Network (IDSN), and processing signals from remote solar system coordinates.",
    },
  ];

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>Guest Lectures</h2>

      {/* Timeline Layout */}
      <div
        style={{
          position: "relative",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px 0",
        }}
      >
        {/* Central timeline line */}
        <div
          style={{
            position: "absolute",
            left: "50px",
            top: 0,
            bottom: 0,
            width: "2px",
            background: "var(--space-cyan)",
            boxShadow: "0 0 10px rgba(0, 242, 254, 0.3)",
          }}
        />

        {/* Timeline Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {lectures.map((lec, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                gap: "30px",
                position: "relative",
              }}
            >
              {/* Timeline Planet Indicator Node */}
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "var(--space-black)",
                  border: "2px solid var(--space-cyan)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                  zIndex: 2,
                  boxShadow: "var(--glow-cyan)",
                  marginLeft: "29px", // aligns center of the node to the 50px line
                  flexShrink: 0,
                }}
              >
                {lec.avatar}
              </div>

              {/* Lecture Card Details */}
              <div
                className="glass"
                style={{
                  flexGrow: 1,
                  padding: "30px",
                  position: "relative",
                  transition: "transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                {/* Time Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "20px",
                    right: "30px",
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-orbitron), sans-serif",
                    color: "var(--space-cyan)",
                    letterSpacing: "1px",
                  }}
                >
                  {lec.time}
                </div>

                <h3
                  className="heading-space text-glow"
                  style={{
                    fontSize: "1.3rem",
                    color: "#ffffff",
                    marginBottom: "5px",
                    maxWidth: "80%",
                  }}
                >
                  {lec.speaker}
                </h3>

                <div
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    color: "var(--space-pink)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "15px",
                  }}
                >
                  {lec.designation}
                </div>

                <h4
                  style={{
                    fontSize: "1.05rem",
                    color: "#ffffff",
                    marginBottom: "10px",
                    fontWeight: "500",
                  }}
                >
                  {lec.topic}
                </h4>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "rgba(243, 243, 247, 0.65)",
                    lineHeight: "1.6",
                  }}
                >
                  {lec.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
