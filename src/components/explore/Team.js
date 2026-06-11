"use client";

import { useEffect, useState, useRef } from "react";
import styles from "../../app/explore/explore.module.css";

export default function Team() {
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  
  const autoRotateRef = useRef(true);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const containerRef = useRef(null);
  
  const members = [
    {
      id: 0,
      name: "Samrat Ghosh",
      role: "Mission Commander (Overall Coordinator)",
      bio: "Aerospace Senior at IIT Kharagpur. Coordinates NSSC logistics, leads collaboration agreements with ISRO, and oversees core committee execution.",
      email: "samrat.ghosh@nssc.in",
      linkedin: "linkedin.com/in/samrat-ghosh-nssc",
    },
    {
      id: 1,
      name: "Ananya Rao",
      role: "Flight Dynamics Lead (Events Head)",
      bio: "Mechanical Engineering major. Conceptualizes and executes all 12+ competitive events, designing arenas, rule sheets, and launcher systems.",
      email: "ananya.rao@nssc.in",
      linkedin: "linkedin.com/in/ananya-rao-nssc",
    },
    {
      id: 2,
      name: "Vikram Malhotra",
      role: "Outreach & Public Relations Lead",
      bio: "Communications major. Directs national outreach programs, manages publicity portals, and anchors guest lecture coordination with space directors.",
      email: "vikram.m@nssc.in",
      linkedin: "linkedin.com/in/vikram-malhotra-nssc",
    },
    {
      id: 3,
      name: "Rohan Mehta",
      role: "Systems Engineer (Tech Lead)",
      bio: "Computer Science major. Deploys registration servers, maintains NSSC scorecards, and designs the automated robotic evaluation tracks.",
      email: "rohan.mehta@nssc.in",
      linkedin: "linkedin.com/in/rohan-mehta-nssc",
    },
    {
      id: 4,
      name: "Sneha Patel",
      role: "Deep Space Funding Lead (Sponsorship)",
      bio: "Economics minor. Handles corporate funding decks, coordinates with aerospace conglomerates, and manages NSSC's annual budget allocations.",
      email: "sneha.patel@nssc.in",
      linkedin: "linkedin.com/in/sneha-patel-nssc",
    },
    {
      id: 5,
      name: "Aarav Sharma",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Industrial Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "aarav.sharma@nssc.in",
      linkedin: "linkedin.com/in/aarav-sharma-nssc",
    },
    {
      id: 6,
      name: "Anshul Gupta",
      role: "Astro-Logistics Lead (Treasurer)",
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "anshul.gupta@nssc.in",
      linkedin: "linkedin.com/in/anshul-gupta-nssc",
    },
    {
      id: 7,
      name: "Rishabh Jain",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "rishabh.jain@nssc.in",
      linkedin: "linkedin.com/in/rishabh-jain-nssc",
    },
    {
      id: 8,
      name: "Maya Verma",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "maya.verma@nssc.in",
      linkedin: "linkedin.com/in/maya-verma-nssc",
    },
    {
      id: 9,
      name: "Aditya Singh",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "        aditya.singh@nssc.in",
      linkedin: "linkedin.com/in/aditya-singh-nssc",  
    },
    {
      id: 10,
      name: "Rishabh Jain",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "rishabh.jain@nssc.in",
      linkedin: "linkedin.com/in/rishabh-jain-nssc",
    },
    {
      id: 11,
      name: "Rishabh Jain",
      role: "Astro-Logistics Lead (Treasurer)",
      
      bio: "Mechanical Engineering Senior. Manages hospitality on-site, campus security credentials for 10k+ cadets, and procurement of model rocket kits.",
      email: "rishabh.jain@nssc.in",
      linkedin: "linkedin.com/in/rishabh-jain-nssc",
    },
  ];

  const N = members.length;
  const rotateStep = 360 / N;
  const radius = 300; // translateZ distance to form the ring

  // Auto rotation loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (autoRotateRef.current && !isDragging) {
        setAngle((prev) => prev - 0.3); // slow continuous spin
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isDragging]);

  // Determine active highlighted card index closest to front (angle = 0 modulo 360)
  // Our carousel rotates the parent, so card index i is at the front when:
  // (angle + i * rotateStep) % 360 = 0.
  // Solving for i: i = -angle / rotateStep.
  const getActiveIndex = () => {
    const rawIndex = Math.round(-angle / rotateStep);
    return ((rawIndex % N) + N) % N;
  };

  const activeIndex = getActiveIndex();

  // Mouse/Touch Drag Handlers
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    autoRotateRef.current = false; // Stop auto rotate
    startXRef.current = clientX;
    startAngleRef.current = angle;
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    const deltaX = clientX - startXRef.current;
    // Drag sensitivity: 1px drag = 0.5 degrees rotation
    setAngle(startAngleRef.current + deltaX * 0.45);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    
    // Snap to the nearest card angle
    const targetIdx = Math.round(-angle / rotateStep);
    const snapAngle = -targetIdx * rotateStep;
    
    // Smooth transition snap
    setAngle(snapAngle);

    // Resume auto-rotation after 3 seconds of inactivity
    setTimeout(() => {
      if (!isDragging) {
        autoRotateRef.current = true;
      }
    }, 3000);
  };

  // Helper Card Click: Centering click card and opening modal
  const handleCardClick = (idx, e) => {
    e.stopPropagation();
    
    // Calculate shortest rotation delta to bring card idx to front (0deg)
    // We want: -idx * rotateStep.
    // However, we must snap relative to current angle to prevent winding backwards.
    const currentTargetIdx = Math.round(-angle / rotateStep);
    const diff = idx - (((currentTargetIdx % N) + N) % N);
    
    // Adjust diff to rotate in shortest direction
    let adjustedDiff = diff;
    if (diff > N / 2) adjustedDiff -= N;
    if (diff < -N / 2) adjustedDiff += N;
    
    const targetAngle = - (currentTargetIdx + adjustedDiff) * rotateStep;

    setAngle(targetAngle);
    autoRotateRef.current = false;

    // Open profile details immediately if already at front, or wait for rotation
    if (idx === activeIndex) {
      setSelectedMember(members[idx]);
    } else {
      setTimeout(() => {
        setSelectedMember(members[idx]);
      }, 350);
    }
  };

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>Our Flight Crew</h2>

      <div style={{ textAlign: "center", marginBottom: "40px", color: "rgba(243, 243, 247, 0.6)" }}>
        Drag or swipe to rotate the carousel. Click a crew member to read their flight logs.
      </div>

      {/* 3D Scene viewport container */}
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "100%",
          height: "450px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          perspective: "1000px",
          overflow: "hidden",
          touchAction: "none",
          cursor: isDragging ? "grabbing" : "grab",
        }}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* 3D Ring Container */}
        <div
          style={{
            position: "relative",
            width: "120px",
            height: "200px",
            transformStyle: "preserve-3d",
            transform: `translateZ(-100px) rotateY(${angle}deg)`,
            transition: isDragging ? "none" : "transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
          }}
        >
          {members.map((m) => {
            const isFront = m.id === activeIndex;
            const cardAngle = m.id * rotateStep;

            return (
              <div
                key={m.id}
                onClick={(e) => handleCardClick(m.id, e)}
                className="glass"
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  top: 0,
                  left: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "20px",
                  textAlign: "center",
                  cursor: "pointer",
                  // CSS 3D ring positioning formula
                  transform: `rotateY(${cardAngle}deg) translateZ(${radius}px) scale(${isFront ? 1.08 : 0.95})`,
                  borderColor: isFront ? "var(--space-cyan)" : "var(--glass-border)",
                  boxShadow: isFront ? "0 0 20px rgba(0, 242, 254, 0.4)" : "none",
                  transition: "transform 0.4s, border-color 0.4s, box-shadow 0.4s",
                  userSelect: "none",
                  WebkitUserSelect: "none",
                }}
              >
                {/* Astronaut Avatar */}
                <div
                  style={{
                    fontSize: "3.5rem",
                    marginBottom: "15px",
                    filter: isFront ? "drop-shadow(var(--glow-cyan))" : "none",
                    transform: isFront ? "scale(1.1)" : "scale(1)",
                    transition: "transform 0.3s",
                  }}
                >
                  {m.avatar}
                </div>

                <h3
                  className="heading-space"
                  style={{
                    fontSize: "1.1rem",
                    color: "#ffffff",
                    marginBottom: "5px",
                    fontWeight: "700",
                  }}
                >
                  {m.name}
                </h3>

                <p
                  style={{
                    fontSize: "0.75rem",
                    color: isFront ? "var(--space-cyan)" : "rgba(243, 243, 247, 0.5)",
                    lineHeight: "1.4",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  {m.role.replace(/\(.*\)/, "")}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Profile details modal popup */}
      {selectedMember && (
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
          onClick={() => {
            setSelectedMember(null);
            autoRotateRef.current = true;
          }}
        >
          <div
            className="glass"
            style={{
              width: "100%",
              maxWidth: "500px",
              padding: "40px",
              position: "relative",
              textAlign: "center",
              boxShadow: "var(--glow-cyan)",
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
              onClick={() => {
                setSelectedMember(null);
                autoRotateRef.current = true;
              }}
            >
              ✕
            </button>

            <div
              style={{
                fontSize: "4.5rem",
                marginBottom: "20px",
                display: "inline-block",
                filter: "drop-shadow(var(--glow-cyan))",
              }}
            >
              {selectedMember.avatar}
            </div>

            <h3
              className="heading-space text-glow"
              style={{
                fontSize: "1.5rem",
                color: "#ffffff",
                marginBottom: "5px",
              }}
            >
              {selectedMember.name}
            </h3>

            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--space-pink)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontWeight: "600",
                marginBottom: "20px",
              }}
            >
              {selectedMember.role}
            </div>

            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.75)",
                lineHeight: "1.6",
                marginBottom: "30px",
              }}
            >
              {selectedMember.bio}
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "center",
                paddingTop: "20px",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div style={{ fontSize: "0.85rem", color: "rgba(243, 243, 247, 0.5)" }}>
                📧 Transmission: <strong style={{ color: "var(--space-cyan)" }}>{selectedMember.email}</strong>
              </div>
              <div style={{ fontSize: "0.85rem", color: "rgba(243, 243, 247, 0.5)" }}>
                🔗 Coordinates: <strong style={{ color: "var(--space-cyan)" }}>{selectedMember.linkedin}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
