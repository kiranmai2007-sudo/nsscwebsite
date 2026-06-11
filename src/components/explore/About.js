"use client";

import styles from "../../app/explore/explore.module.css";

export default function About() {
  const stats = [
    { label: "Successful Years", value: "13+" },
    { label: "STAC", value: "150+" },
    { label: "Yearly participants", value: "1500+" },
    { label: "Total Participants", value: "12000+" },
  ];

  const highlights = [
    {
      title: "IIT Kharagpur's Space Legacy",
      desc: "A legacy of innovation and excellence, IIT Kharagpur has been at the forefront of space exploration for over a century.",
      
    },
    {
      title: "Interactive Space Workshops",
      desc: "Get hands-on training in astrophotography, rocket propulsion engineering, satellite communication, and space-grade materials.",
      
    },
    {
      title: "National Competition",
      desc: "Compete against the brightest minds from top tier institutions across the country in diverse design, coding, and analytical challenges.",
    
    },
  ];

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>About NSSC</h2>

      {/* Main Glass Console */}
      <div
        className="glass"
        style={{
          padding: "40px",
          marginBottom: "40px",
          lineHeight: "1.8",
          color: "rgba(243, 243, 247, 0.9)",
          fontSize: "1.1rem",
        }}
      >
        <p style={{ marginBottom: "20px" }}>
          The <strong>National Students' Space Challenge (NSSC)</strong>  is the centrepiece of spAts. As the name suggests, NSSC is a national-level fest dedicated solely towards space and space technology. The fest began in 2011 when the society decided to independently host a fest to provide a platform to the aspiring engineers and scientists of India who were only waiting for an opportunity to showcase their talents. Various other events, such as autonomous and manual bot-making, space quizzes, case studies and astrophotography, have been added over the years. Besides the events, the National Students' Space Challenge is famous for its supremely successful guest lectures, exhibitions and workshops.


        </p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "50px",
        }}
      >
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="glass"
            style={{
              padding: "25px",
              textAlign: "center",
              borderLeft: "3px solid var(--space-cyan)",
            }}
          >
            <div
              className="heading-space text-glow"
              style={{
                fontSize: "1.8rem",
                fontWeight: "700",
                color: "#ffffff",
                marginBottom: "8px",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "rgba(243, 243, 247, 0.6)",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Highlights */}
      <h3
        className="heading-space"
        style={{
          fontSize: "1.5rem",
          marginBottom: "25px",
          color: "#ffffff",
          textAlign: "center",
          letterSpacing: "2px",
        }}
      >
        Portal Features & Highlights
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "25px",
        }}
      >
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="glass"
            style={{
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div style={{ fontSize: "2.5rem" }}>{item.icon}</div>
            <h4
              className="heading-space"
              style={{
                fontSize: "1.1rem",
                color: "var(--space-cyan)",
                letterSpacing: "1px",
              }}
            >
              {item.title}
            </h4>
            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.65)",
                lineHeight: "1.6",
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
