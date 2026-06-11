"use client";

import { useState } from "react";
import styles from "../../app/explore/explore.module.css";
import pageStyles from "../../app/page.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Comms signal corrupted! Please fill in all fields.");
      return;
    }
    // Simulate signal transmission
    setIsSent(true);
  };

  return (
    <div className={styles.sectionContainer}>
      <h2 className={`${styles.sectionTitle} heading-space`}>Signal Uplink</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "start",
        }}
      >
        {/* Contact info logs */}
        <div
          className="glass"
          style={{
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "25px",
          }}
        >
          <h3
            className="heading-space text-glow"
            style={{
              fontSize: "1.2rem",
              color: "#ffffff",
              letterSpacing: "1px",
              marginBottom: "10px",
            }}
          >
            Mission Command Coordinates
          </h3>

          <div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--space-pink)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "5px",
                fontWeight: "600",
              }}
            >
              📍 Base Coordinates
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.75)",
                lineHeight: "1.5",
              }}
            >
              Space Technology Students' Society (spITSS)
              <br />
              Kalpana Chawla Space Centre,
              <br />
              IIT Kharagpur, West Bengal, India - 721302
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--space-cyan)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "5px",
                fontWeight: "600",
              }}
            >
              📧 Comms Frequencies
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.75)",
              }}
            >
              General: info@nssc.in
              <br />
              Registration queries: register@nssc.in
            </p>
          </div>

          <div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--space-purple)",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "5px",
                fontWeight: "600",
              }}
            >
              📞 Telephone Signal
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                color: "rgba(243, 243, 247, 0.75)",
              }}
            >
              +91-3222-282299 (Office)
              <br />
              +91-9876543210 (Admissions)
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className="glass"
          style={{
            padding: "40px",
          }}
        >
          {!isSent ? (
            <>
              <h3
                className="heading-space text-glow"
                style={{
                  fontSize: "1.2rem",
                  color: "#ffffff",
                  letterSpacing: "1px",
                  marginBottom: "20px",
                }}
              >
                Transmit Query Signal
              </h3>

              <form onSubmit={handleSubmit}>
                <div className={pageStyles.formGroup}>
                  <label htmlFor="c-name">Cadet Name</label>
                  <input
                    type="text"
                    id="c-name"
                    name="name"
                    required
                    placeholder="e.g. Buzz Aldrin"
                    value={formData.name}
                    onChange={handleChange}
                    className={pageStyles.formInput}
                  />
                </div>

                <div className={pageStyles.formGroup}>
                  <label htmlFor="c-email">Comms Email</label>
                  <input
                    type="email"
                    id="c-email"
                    name="email"
                    required
                    placeholder="e.g. buzz@nasa.gov"
                    value={formData.email}
                    onChange={handleChange}
                    className={pageStyles.formInput}
                  />
                </div>

                <div className={pageStyles.formGroup}>
                  <label htmlFor="c-subject">Signal Header (Subject)</label>
                  <input
                    type="text"
                    id="c-subject"
                    name="subject"
                    placeholder="e.g. Rover suspension blueprints"
                    value={formData.subject}
                    onChange={handleChange}
                    className={pageStyles.formInput}
                  />
                </div>

                <div className={pageStyles.formGroup}>
                  <label htmlFor="c-message">Payload Message</label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows="4"
                    placeholder="Provide detailed instructions or questions..."
                    value={formData.message}
                    onChange={handleChange}
                    className={pageStyles.formInput}
                    style={{ resize: "none", fontFamily: "inherit" }}
                  />
                </div>

                <button type="submit" className={pageStyles.submitBtn}>
                  Transmit Comms
                </button>
              </form>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div
                style={{
                  fontSize: "4rem",
                  color: "var(--space-pink)",
                  marginBottom: "20px",
                  filter: "drop-shadow(var(--glow-pink))",
                  animation: "pulse-glow 1s infinite alternate",
                }}
              >
                📡
              </div>
              <h3
                className="heading-space"
                style={{
                  color: "#ffffff",
                  fontSize: "1.4rem",
                  marginBottom: "15px",
                }}
              >
                Transmission Active!
              </h3>
              <p
                style={{
                  color: "rgba(243, 243, 247, 0.7)",
                  lineHeight: "1.6",
                  marginBottom: "25px",
                  fontSize: "0.95rem",
                }}
              >
                Commander <strong>{formData.name}</strong>, your query regarding{" "}
                <strong>{formData.subject || "General Inquiries"}</strong> has
                been beamed to NSSC Comms center. Our flight controller will respond shortly.
              </p>
              <button
                onClick={() => {
                  setIsSent(false);
                  setFormData({ name: "", email: "", subject: "", message: "" });
                }}
                className={pageStyles.submitBtn}
                style={{
                  maxWidth: "200px",
                  background: "var(--space-pink)",
                  boxShadow: "var(--glow-pink)",
                }}
              >
                New Transmission
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
