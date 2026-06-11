"use client";

import { useState } from "react";
import styles from "../../app/explore/explore.module.css";

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const eventList = [
    {
      id: "ares",
      title: "Ares",
      category: "Technical",
      tagline: "Unleash hydraulic propulsion to touch the sky.",
      description:
        "Design, construct and launch a stable model water rocket pressurized with compressed air and water. The objective is to achieve maximum flight duration and target accuracy.",
      teamSize: "2 - 4 Cadets",
      rules: [
        "Rockets must use only water and air pressure as propellants.",
        "Commercially manufactured rocket parts are prohibited (except nozzles).",
        "The pressure chamber must not exceed 2.2 Liters in volume.",
        "Launchers will be provided by NSSC; connections must be compatible.",
      ],
    },
    {
      id: "astrophotography",
      title: "Astrophotography",
      category: "Photography",
      tagline: "Capture the beauty of the cosmos.",
      description:
        "Document celestial objects and phenomena through high-quality astrophotography, showcasing the wonders of the universe.",
      teamSize: "1 - 2 Cadets",
      rules: [
        "Images must be taken with a camera capable of long-exposure photography.",
        "All images must be original work; plagiarism will result in disqualification.",
        "Images must be submitted in RAW format with proper metadata.",
        "Entries must be submitted within the designated submission window.",
      ],
      teamSize: "3 - 5 Cadets",
      rules: [
        "The rover dimensions must not exceed 40cm x 40cm x 40cm.",
        "Weight limit: Maximum 5 kg (excluding battery).",
        "The rover must carry a water vial payload without spilling during navigation.",
        "Wireless control range must exceed 30 meters.",
      ],
    },
    {
      id: "Astrobyte",
      title: "Astrobyte",
      category: "Astronomy",
      tagline: "Test your cerebral mapping of the galaxies.",
      description:
        "India's largest space science quiz. Put your knowledge of orbital mechanics, astrophysics, space program history, and cosmic phenomena to the test.",
      teamSize: "1 - 2 Cadets",
      rules: [
        "Round 1: Online screening questionnaire (30 MCQ questions).",
        "Round 2: Written test on-site at IIT Kharagpur.",
        "Round 3: Grand Stage Quiz with interactive buzzer rounds.",
        "Use of electronic gadgets is strictly prohibited during quizzes.",
      ],
    },
    {
      id: "case-study",
      title: "Case Study",
      category: "Presentations",
      tagline: "Present your blueprint for future exploration.",
      description:
        "A research paper presentation competition. Present your original research or design proposals on orbital dynamics, deep space exploration propulsion, or astrobiology.",
      teamSize: "1 - 3 Cadets",
      rules: [
        "Papers must follow standard IEEE format.",
        "Submissions must be original work; plagiarism exceeds 10% will be disqualified.",
        "Presentation time: 10 minutes slide deck + 5 minutes Q&A with ISRO panel.",
        "Abstract submission deadline: 3 weeks prior to event.",
      ],
    },
    {
      id: "Cosmomath",
      title: "Cosmo-math",
      category: "Academics",
      tagline: "Solve complex mathematical problems in space science.",
      description:
        "Build and program an autonomous crawler robot that can detect grid paths, sort payload elements based on color codes, and place them on launch platforms.",
      teamSize: "2 - 4 Cadets",
      rules: [
        "Robots must be fully autonomous (no manual intervention after startup).",
        "Power source must not exceed 12V DC onboard.",
        "Maximum completion time on the arena: 5 minutes.",
        "Color sensors and proximity sensors are permitted.",
      ],
    },
    {
      id: "liftoff",
      title: "Lift-Off",
      category: "Aerospace",
      tagline: "Draft a case study on orbital mechanics.",
      description:
        "Analyze a complex launch trajectory problem, propose gravity-assist trajectories, and execute orbit insertions for mock scientific payloads bound for outer planets.",
      teamSize: "1 - 3 Cadets",
      rules: [
        "Case file released 48 hours prior to final presentation.",
        "Submissions must contain mathematical orbital analysis and script codes (MATLAB/Python).",
        "Explain launch site selection and orbital decay countermeasures.",
      ],
    },
    {
      id: "data-analytics",
      title: "Data Analytics",
      category: "Academics",
      tagline: "Analyze and interpret complex space science data.",
      description:
        "A competition to analyze and present insights from real-world space science datasets.",
      teamSize: "1 - 3 Cadets",
      rules: [
        "Submissions must include a detailed analysis report and visualizations.",
        "Data sources must be properly cited and accessible.",
        "Presentations should be clear and engaging, suitable for a general audience.",
      ],
      teamSize: "2 - 4 Cadets",
      rules: [
        "Robots must be fully autonomous (no manual intervention after startup).",
        "Power source must not exceed 12V DC onboard.",
        "Maximum completion time on the arena: 5 minutes.",
        "Color sensors and proximity sensors are permitted.",
      ],
    },    
    {
      id: "eggstravaganza",
      title: "Eggstravaganza",
      category: "Technical",
      tagline: "Creative engineering challenge with egg protection mechanisms.",
      description:
        "Put your engineering skills to the test in the ultimate egg-dropping challenge! Design and build a contraption that can protect a raw egg from a drop from a specified height. Will your creation withstand the impact? Let's see who can build the most resilient egg-protecting device!",
      teamSize: "2 - 4 Cadets",
      rules: [
        "This is a team event which is open to college students only.",
        "Each team can have a maximum of 4 and a minimum of 1 participant.",
        "After registering on NSSC's website, the TEAM LEADER should register for the event on Unstop as well.",
        "Color sensors and proximity sensors are permitted.", 
      ]
    },
    {
      id: "maze-runner",
      title: "Maze Runner",
      category: "Technical",
      tagline: "Navigate a maze with an autonomous robot.",
      description:
        "Design and build an autonomous robot that can navigate through a complex maze as quickly as possible.",
      teamSize: "2 - 4 Cadets",
      rules: [
        "Robots must be fully autonomous (no manual intervention after startup).",
        "Power source must not exceed 12V DC onboard.",
        "Maximum completion time on the arena: 5 minutes.",
        "Color sensors and proximity sensors are permitted.", 
      ]
    },
    {
      id: "paper-presentation",
      title: "Paper Presentation",
      category: "Presentations",
      tagline: "Present your research in a concise and engaging manner.",
      description:
        "Share your research findings with a well-structured presentation that highlights the significance and impact of your work.",
      teamSize: "2 - 4 Cadets",
      rules: [
        "Robots must be fully autonomous (no manual intervention after startup).",
        "Power source must not exceed 12V DC onboard.",
        "Maximum completion time on the arena: 5 minutes.",
        "Color sensors and proximity sensors are permitted.", 
      ]
    },
    {
      id: "pitch-the-cosmos",
      title: "Pitch the Cosmos",
      category: "Presentations",
      tagline: "Present your ideas for space exploration.",
      description:
        "Present your innovative ideas for space exploration in a compelling pitch that showcases the potential impact of your concepts.",
      teamSize: "2 - 4 Cadets",
      rules: [
        "Robots must be fully autonomous (no manual intervention after startup).",
        "Power source must not exceed 12V DC onboard.",
        "Maximum completion time on the arena: 5 minutes.",
        "Color sensors and proximity sensors are permitted.", 
      ]
    },

  ];

  const categories = ["All", "Presentations", "Technical", "Photography", "Academics"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents =
    activeCategory === "All"
      ? eventList
      : eventList.filter((e) => e.category === activeCategory);

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>NSSC Competitions</h2>

      {/* Category Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="glass"
            style={{
              padding: "10px 20px",
              fontFamily: "var(--font-orbitron), sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "1px",
              textTransform: "uppercase",
              cursor: "pointer",
              color: activeCategory === cat ? "var(--space-cyan)" : "rgba(255, 255, 255, 0.7)",
              borderColor: activeCategory === cat ? "var(--space-cyan)" : "rgba(0, 242, 254, 0.1)",
              background: activeCategory === cat ? "rgba(0, 242, 254, 0.1)" : "rgba(8, 8, 24, 0.4)",
              borderRadius: "20px",
              transition: "all 0.3s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Event Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px",
        }}
      >
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            className="glass"
            onClick={() => setSelectedEvent(evt)}
            style={{
              padding: "30px",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "15px",
                right: "20px",
                fontSize: "0.75rem",
                fontFamily: "var(--font-orbitron), sans-serif",
                color: "var(--space-pink)",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              {evt.category}
            </div>

            <div style={{ fontSize: "3rem", marginBottom: "5px" }}>{evt.icon}</div>

            <h3
              className="heading-space text-glow"
              style={{
                fontSize: "1.4rem",
                color: "#ffffff",
                letterSpacing: "1px",
              }}
            >
              {evt.title}
            </h3>

            <p
              style={{
                fontSize: "0.9rem",
                fontWeight: "500",
                color: "var(--space-cyan)",
              }}
            >
              {evt.tagline}
            </p>

            <p
              style={{
                fontSize: "0.9rem",
                color: "rgba(243, 243, 247, 0.6)",
                lineHeight: "1.5",
              }}
            >
              {evt.description.substring(0, 100)}...
            </p>

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "15px",
                borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                fontSize: "0.85rem",
              }}
            >
              <span style={{ color: "rgba(243, 243, 247, 0.5)" }}>
                Prizes: <strong style={{ color: "#ffffff" }}>{evt.prize}</strong>
              </span>
              <span
                style={{
                  color: "var(--space-cyan)",
                  fontFamily: "var(--font-orbitron), sans-serif",
                  fontSize: "0.75rem",
                }}
              >
                Launch Console ➔
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Popup Modal */}
      {selectedEvent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(3, 0, 10, 0.85)",
            backdropFilter: "blur(8px)",
            zIndex: 200,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
          }}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="glass"
            style={{
              width: "100%",
              maxWidth: "650px",
              padding: "40px",
              position: "relative",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 0 30px rgba(0, 242, 254, 0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "none",
                border: "none",
                color: "rgba(255, 255, 255, 0.5)",
                fontSize: "1.5rem",
                cursor: "pointer",
              }}
              onClick={() => setSelectedEvent(null)}
            >
              ✕
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px" }}>
              <span style={{ fontSize: "3rem" }}>{selectedEvent.icon}</span>
              <div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--space-pink)",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-orbitron), sans-serif",
                    letterSpacing: "1px",
                  }}
                >
                  {selectedEvent.category} Division
                </span>
                <h3
                  className="heading-space text-glow"
                  style={{ fontSize: "1.8rem", color: "#ffffff", letterSpacing: "1px" }}
                >
                  {selectedEvent.title}
                </h3>
              </div>
            </div>

            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--space-cyan)",
                marginBottom: "15px",
                lineHeight: "1.4",
              }}
            >
              {selectedEvent.tagline}
            </p>

            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.8)",
                lineHeight: "1.6",
                marginBottom: "25px",
              }}
            >
              {selectedEvent.description}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                marginBottom: "25px",
                padding: "20px",
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <div>
                <div style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "rgba(243, 243, 247, 0.5)", letterSpacing: "1px", marginBottom: "5px" }}>
                  Prize Pool
                </div>
                <div style={{ fontSize: "1.3rem", fontWeight: "700", color: "#ffffff" }}>
                  {selectedEvent.prize}
                </div>
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "rgba(243, 243, 247, 0.5)", letterSpacing: "1px", marginBottom: "5px" }}>
                  Crew Size
                </div>
                <div style={{ fontSize: "1.1rem", fontWeight: "600", color: "#ffffff", paddingTop: "2px" }}>
                  {selectedEvent.teamSize}
                </div>
              </div>
            </div>

            <h4
              className="heading-space"
              style={{
                fontSize: "1rem",
                color: "#ffffff",
                letterSpacing: "1px",
                marginBottom: "12px",
              }}
            >
              Mission Directives (Rules)
            </h4>

            <ul style={{ paddingLeft: "20px", marginBottom: "30px" }}>
              {selectedEvent.rules.map((rule, idx) => (
                <li
                  key={idx}
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(243, 243, 247, 0.7)",
                    lineHeight: "1.6",
                    marginBottom: "8px",
                  }}
                >
                  {rule}
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setSelectedEvent(null);
                // Dispatch event or callback to open global registration modal
                window.dispatchEvent(new CustomEvent("open-registration", { detail: { event: selectedEvent.id } }));
              }}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "8px",
                border: "none",
                fontFamily: "var(--font-orbitron), sans-serif",
                fontSize: "1rem",
                fontWeight: "600",
                letterSpacing: "1px",
                background: "var(--space-purple)",
                color: "#ffffff",
                cursor: "pointer",
                boxShadow: "0 0 15px rgba(0, 242, 254, 0.3)",
                transition: "all 0.3s",
              }}
            >
              Register for this Mission
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
