"use client";

import { useState } from "react";
import styles from "../app/page.module.css";

export default function RegisterModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    event: "space-quiz",
    year: "1st",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.college) {
      alert("Please fill in all coordinates (fields)!");
      return;
    }
    // Simulate API registration transmission
    setIsSubmitted(true);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={`${styles.modalContent} glass`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>

        {!isSubmitted ? (
          <>
            <h2 className={`${styles.modalTitle} heading-space`}>
              Cosmic Registration
            </h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Cadet Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Neil Armstrong"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Comms Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. neil@nasa.gov"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="college">Academy / Institution</label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  required
                  placeholder="e.g. IIT Kharagpur"
                  value={formData.college}
                  onChange={handleChange}
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="event">Mission of Interest (Event)</label>
                <select
                  id="event"
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  className={styles.formSelect}
                >
                  <option value="space-quiz">CosmoQuest (Space Quiz)</option>
                  <option value="water-rocketry">HydroThrust (Water Rocketry)</option>
                  <option value="rover-design">Rover Rangers (Rover Design)</option>
                  <option value="paper-presentation">Stellar Scholar (Paper Presentation)</option>
                  <option value="case-study">Galactic Strategy (Case Study)</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="year">Year of Study</label>
                <select
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className={styles.formSelect}
                >
                  <option value="1st">1st Year</option>
                  <option value="2nd">2nd Year</option>
                  <option value="3rd">3rd Year</option>
                  <option value="4th">4th Year</option>
                  <option value="other">Postgraduate / Other</option>
                </select>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Initiate Launch
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div
              style={{
                fontSize: "4rem",
                color: "var(--space-cyan)",
                marginBottom: "20px",
                filter: "drop-shadow(var(--glow-cyan))",
              }}
            >
              🚀
            </div>
            <h2
              className="heading-space"
              style={{
                color: "#ffffff",
                fontSize: "1.8rem",
                marginBottom: "15px",
              }}
            >
              Transmission Successful!
            </h2>
            <p
              style={{
                color: "rgba(243, 243, 247, 0.7)",
                lineHeight: "1.6",
                marginBottom: "30px",
              }}
            >
              Welcome to the NSSC crew, <strong>{formData.name}</strong>! Your
              coordinates have been registered for the <strong>{formData.event.replace("-", " ").toUpperCase()}</strong>. Keep your sensors active for further instructions.
            </p>
            <button
              onClick={onClose}
              className={styles.submitBtn}
              style={{
                maxWidth: "200px",
                background: "var(--space-cyan)",
                color: "var(--space-black)",
                boxShadow: "var(--glow-cyan)",
              }}
            >
              Close Console
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
