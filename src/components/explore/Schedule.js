"use client";

import { useEffect, useState, useRef } from "react";
import styles from "../../app/explore/explore.module.css";

export default function Schedule() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeEvent, setActiveEvent] = useState(null);
  const [rocketPos, setRocketPos] = useState({ x: 400, y: 100, rotation: 0 });
  
  const requestRef = useRef(null);
  const angleRef = useRef(0); // Current orbital angle in radians

  const rx = 320; // Ellipse semi-major axis (X-radius)
  const ry = 180; // Ellipse semi-minor axis (Y-radius)
  const cx = 400; // Center X coordinate of SVG board
  const cy = 250; // Center Y coordinate of SVG board

  // Day Schedule represented as Planets
  const scheduleEvents = [
    {
      id: 0,
      name: "Hermes Core",
      planet: "Ares",
      color: "#a5a5af",
      angle: 0,
      time: "Day 1 - 09:00",
      event: "Crew Check-In & Diagnostics",
      speaker: "NSSC Registry Comms",
      desc: "Arrival of registered students, kit distribution, biometric check-in, and allocation of team quarters inside the IIT KGP campus.",
    },
    {
      id: 1,
      name: "Cytherea Hub",
      planet: "Astrophotography",
      color: "#e39b59",
      angle:(2 * Math.PI) / 13,
      time: "Day 1 - 10:30",
      event: "Opening Ceremony & Keynote",
      speaker: "ISRO Dignitaries",
      desc: "Official commencement of NSSC 2026. Speeches by space science directors on the current frontiers of galactic exploration.",
    },
    {
      id: 2,
      name: "Tellus Base",
      planet: "Astrobyte",
      color: "#2f80ed",
      angle: (4 * Math.PI) / 13,
      time: "Day 1 - 14:00",
      event: "HydroThrust Launch Phase",
      speaker: "Aerospace Panel",
      desc: "Water rocket flight rounds on the main fields. Checking aerodynamics, nozzle thrust, and parachuting recovery mechanisms.",
    },
    {
      id: 3,
      name: "Ares Station",
      planet: "Case Study",
      color: "#eb5757",
      angle: (6 * Math.PI) / 13,
      time: "Day 2 - 10:00",
      event: "Rover Rangers Survival Runs",
      speaker: "Robotics Jury",
      desc: "All-terrain rovers face the artificial lunar sand beds, rock climbs, and autonomous hazard avoidance challenges.",
    },
    {
      id: 4,
      name: "Kronos Ring",
      planet: "Cosmomath",
      color: "#f2c94c",
      angle: (8 * Math.PI) / 13,
      time: "Day 2 - 14:30",
      event: "Main Guest Lecture",
      speaker: "Dr. Mylswamy Annadurai",
      desc: "India's Lunar exploration journey: Chandrayaan success, payload physics, and structural satellite operations.",
    },
    {
      id: 5,
      name: "Zeus Hub",
      planet: "Data Analytics",
      color: "#d2a07a",
      angle: (10 * Math.PI) / 13,
      time: "Day 2 - 17:00",
      event: "CosmoQuest Preliminary Quiz",
      speaker: "Quizmaster Panel",
      desc: "Written and verbal screening tests in the Vikram Sarabhai Hall to shortlist teams for the buzzer rounds.",
    },
    {
      id: 6,
      name: "Caelus Post",
      planet: "Eggstravaganza",
      color: "#56ccf2",
      angle: (12 * Math.PI) / 13,
      time: "Day 3 - 10:00",
      event: "Stellar Scholar Presentations",
      speaker: "ISRO Scientists Panel",
      desc: "Shortlisted candidates present IEEE research papers on micro-propulsion systems and solar wind radiation mapping.",
    },
    {
      id: 7,
      name: "Poseidon Base",
      planet: "Lift-Off",
      color: "#2d9cdb",
      angle: (14 * Math.PI) / 13,
      time: "Day 3 - 16:00",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },
    {
      id: 8,
      name: "Hermes Core",
      planet: "Maze-runner",
      color: "#a5a5af",
      angle: (16 * Math.PI) / 13,
      time: "Day 4 - 09:00",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },
    {
      id: 9,
      name: "Cytherea Hub",
      planet: "Paper Presentation",
      color: "#e39b59",
      angle: (18 * Math.PI) / 13,
      time: "Day 4 - 10:30",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },
    {
      id: 10,
      name: "Tellus Base",
      planet: "Pitch The Cosmos",
      color: "#2f80ed",
      angle: (20 * Math.PI) / 13,
      time: "Day 4 - 14:00",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },
    {
      id: 11,
      name: "Ares Station",
      planet: "Space Art",
      color: "#eb5757",
      angle: (22 * Math.PI) / 13,
      time: "Day 4 - 17:00",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },
    {
      id: 12,
      name: "Kronos Ring",
      planet: "Space Quiz",
      color: "#f2c94c",
      angle: (24 * Math.PI) / 13,
      time: "Day 4 - 19:30",
      event: "Closing Ceremony & Awards",
      speaker: "NSSC Directorate",
      desc: "Grand finale, award distribution of cash prizes, final address by the director, and official closing of NSSC 2026.",
    },

  ];

  // Map planet angle to X and Y coordinates on the ellipse
  const getPlanetPos = (angle) => {
    return {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    };
  };

  useEffect(() => {
    const updatePosition = () => {
      if (!isPlaying) return;

      // Update angle (speed controls orbit speed)
      angleRef.current = (angleRef.current + 0.006) % (Math.PI * 2);

      // Rocket coordinates
      const x = cx + rx * Math.cos(angleRef.current);
      const y = cy + ry * Math.sin(angleRef.current);

      // Calculate tangent for rotation
      // dx/dt = -rx * sin(t), dy/dt = ry * cos(t)
      const dx = -rx * Math.sin(angleRef.current);
      const dy = ry * Math.cos(angleRef.current);
      
      // Calculate rotation in degrees (add 90deg offset so rocket points forward)
      const rotation = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      setRocketPos({ x, y, rotation });
      requestRef.current = requestAnimationFrame(updatePosition);
    };

    if (isPlaying) {
      requestRef.current = requestAnimationFrame(updatePosition);
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isPlaying]);

  const handleStopToggle = () => {
    if (isPlaying) {
      // STOP: Pause flight and snap to the nearest planet event
      setIsPlaying(false);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);

      const currentAngle = angleRef.current;
      
      // Find the closest event by comparing angles modulo 2pi
      let closest = scheduleEvents[0];
      let minDiff = Math.PI * 2;

      scheduleEvents.forEach((item) => {
        let diff = Math.abs(currentAngle - item.angle);
        // Normalize wrap-around angles
        if (diff > Math.PI) diff = Math.PI * 2 - diff;

        if (diff < minDiff) {
          minDiff = diff;
          closest = item;
        }
      });

      // Snap rocket position to the closest planet's exact coordinates
      const targetPos = getPlanetPos(closest.angle);
      const dx = -rx * Math.sin(closest.angle);
      const dy = ry * Math.cos(closest.angle);
      const rotation = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      setRocketPos({ x: targetPos.x, y: targetPos.y, rotation });
      angleRef.current = closest.angle; // update reference angle
      setActiveEvent(closest); // Open detail popup modal
    } else {
      // RESUME: Ignite and continue flight
      setIsPlaying(true);
      setActiveEvent(null);
    }
  };

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>Fest Schedule</h2>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={handleStopToggle}
          className="glass"
          style={{
            fontFamily: "var(--font-orbitron), sans-serif",
            fontSize: "1rem",
            fontWeight: "700",
            letterSpacing: "2px",
            padding: "15px 35px",
            borderRadius: "30px",
            border: `2px solid ${isPlaying ? "var(--space-pink)" : "var(--space-cyan)"}`,
            cursor: "pointer",
            background: isPlaying ? "rgba(255, 0, 127, 0.1)" : "rgba(0, 242, 254, 0.1)",
            color: isPlaying ? "var(--space-pink)" : "var(--space-cyan)",
            boxShadow: isPlaying ? "0 0 15px rgba(255, 0, 127, 0.2)" : "0 0 15px rgba(0, 242, 254, 0.2)",
            transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
            textTransform: "uppercase",
          }}
        >
          {isPlaying ? "⚡ Stop Rocket (Show Details)" : "🔥 Ignite Thrusters (Resume)"}
        </button>
      </div>

      {/* Orbit Visualization board */}
      <div
        className="glass"
        style={{
          width: "100%",
          maxWidth: "850px",
          height: "500px",
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
          background: "rgba(5, 5, 15, 0.6)",
        }}
      >
        <svg
          viewBox="0 0 800 500"
          style={{
            width: "100%",
            height: "100%",
          }}
        >
          {/* Orbital path Ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="rgba(0, 242, 254, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="5,4"
          />

          {/* Central Cosmic Core (Sun) */}
          <g transform={`translate(${cx}, ${cy})`}>
            <circle r="20" fill="var(--space-purple)" />
            <text
              textAnchor="middle"
              dy="5"
              fill="#ffffff"
              style={{
                fontFamily: "var(--font-orbitron), sans-serif",
                fontSize: "0.6rem",
                fontWeight: "bold",
                letterSpacing: "1px",
              }}
            >
              CORE
            </text>
          </g>



          {/* Draw Planet Nodes */}
          {scheduleEvents.map((evt) => {
            const pos = getPlanetPos(evt.angle);
            return (
              <g
                key={evt.id}
                cursor="pointer"
                onClick={() => {
                  setIsPlaying(false);
                  angleRef.current = evt.angle;
                  setRocketPos({
                    x: pos.x,
                    y: pos.y,
                    rotation: ((Math.atan2(ry * Math.cos(evt.angle), -rx * Math.sin(evt.angle)) * 180) / Math.PI + 90),
                  });
                  setActiveEvent(evt);
                }}
              >
                {/* Hover Glow circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="22"
                  fill="none"
                  stroke={evt.color}
                  strokeWidth="1"
                  opacity="0.3"
                />
                {/* Planet Circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="12"
                  fill={evt.color}
                  filter="drop-shadow(0 0 5px rgba(255,255,255,0.2))"
                />
                {/* Planet tag texts */}
                <text
                  x={pos.x}
                  y={pos.y - 20}
                  textAnchor="middle"
                  fill="#ffffff"
                  style={{
                    fontFamily: "var(--font-orbitron), sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "1px",
                    fontWeight: "500",
                  }}
                >
                  {evt.planet}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + 25}
                  textAnchor="middle"
                  fill="var(--space-cyan)"
                  style={{
                    fontSize: "0.6rem",
                  }}
                >
                  {evt.time}
                </text>
              </g>
            );
          })}

          {/* Floating stylized Rocket */}
          <g
            transform={`translate(${rocketPos.x}, ${rocketPos.y}) rotate(${rocketPos.rotation})`}
            style={{
              transition: isPlaying ? "none" : "transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
            }}
          >
            {/* Rocket Flame */}
            <path
              d="M-4 12 L0 24 L4 12 Z"
              fill="orange"
              filter="blur(1px)"
              opacity={isPlaying ? 1 : 0.2}
            />
            {/* Rocket Body */}
            <path
              d="M0 -15 C3 -6 4 8 4 12 L-4 12 C-4 8 -3 -6 0 -15 Z"
              fill="#ffffff"
              stroke="var(--space-cyan)"
              strokeWidth="1"
            />
            {/* Fin Left */}
            <path d="M-4 6 L-8 12 L-4 10 Z" fill="var(--space-pink)" />
            {/* Fin Right */}
            <path d="M4 6 L8 12 L4 10 Z" fill="var(--space-pink)" />
          </g>
        </svg>
      </div>

      {/* Event Details Popup */}
      {activeEvent && (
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
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="glass"
            style={{
              width: "100%",
              maxWidth: "500px",
              padding: "35px",
              position: "relative",
              textAlign: "left",
              boxShadow: `0 0 30px ${activeEvent.color}`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "none",
                border: "none",
                color: "rgba(255, 255, 255, 0.5)",
                fontSize: "1.3rem",
                cursor: "pointer",
              }}
              onClick={() => setActiveEvent(null)}
            >
              ✕
            </button>

            <div
              style={{
                fontSize: "0.75rem",
                fontFamily: "var(--font-orbitron), sans-serif",
                color: activeEvent.color,
                letterSpacing: "2px",
                marginBottom: "5px",
                textTransform: "uppercase",
              }}
            >
              Orbit Sector: {activeEvent.name} ({activeEvent.planet})
            </div>

            <h3
              className="heading-space text-glow"
              style={{
                fontSize: "1.4rem",
                color: "#ffffff",
                marginBottom: "8px",
              }}
            >
              {activeEvent.event}
            </h3>

            <div
              style={{
                display: "inline-block",
                padding: "4px 10px",
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${activeEvent.color}`,
                borderRadius: "4px",
                fontSize: "0.8rem",
                color: "#ffffff",
                marginBottom: "20px",
              }}
            >
              🕒 Time Coordinate: <strong>{activeEvent.time}</strong>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "rgba(243, 243, 247, 0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  marginBottom: "3px",
                }}
              >
                Speaker / Transmission Lead
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--space-cyan)" }}>
                {activeEvent.speaker}
              </div>
            </div>

            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.75)",
                lineHeight: "1.6",
                marginBottom: "25px",
              }}
            >
              {activeEvent.desc}
            </p>

            <button
              onClick={() => setIsPlaying(true)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "none",
                fontFamily: "var(--font-orbitron), sans-serif",
                fontSize: "0.9rem",
                fontWeight: "600",
                letterSpacing: "1px",
                background: "var(--space-cyan)",
                color: "var(--space-black)",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            >
              Resume Rocket Flight
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
