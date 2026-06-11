"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import SpaceBackground from "../components/SpaceBackground";
import RegisterModal from "../components/RegisterModal";

export default function Home() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <div className={styles.container}>
      {/* 3D Parallax Canvas Starfield & Nebula */}
      <SpaceBackground />

      {/* Main UI Console */}
      <main className={`${styles.console} glass`}>
        <div className={styles.logoArea}>
          <h1 className={`${styles.nsscTitle} heading-space`}>NSSC 2026</h1>
          <p className={styles.subtitle}>National Students' Space Challenge</p>
        </div>

        <p className={styles.description}>
          Step into India's premier space science festival. Unleash your inner
          astronaut, build rocket propulsion models, pilot rovers, and learn from
          leading space scientists in the cosmos.
        </p>

        <div className={styles.buttonGroup}>
          <Link href="/explore" className={`${styles.btn} ${styles.btnExplore}`}>
            Explore
          </Link>
          <button
            onClick={() => setIsRegisterOpen(true)}
            className={`${styles.btn} ${styles.btnRegister}`}
          >
            Register
          </button>
        </div>
      </main>

      {/* Glassmorphic Registration Console */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
}
