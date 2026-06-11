"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./explore.module.css";
import SpaceBackground from "../../components/SpaceBackground";
import RegisterModal from "../../components/RegisterModal";

// Import Subpages
import About from "../../components/explore/About";
import Events from "../../components/explore/Events";
import Lectures from "../../components/explore/Lectures";
import TelescopeGallery from "../../components/explore/Gallery";
import Schedule from "../../components/explore/Schedule";
import Sponsors from "../../components/explore/Sponsors";
import Team from "../../components/explore/Team";
import Contact from "../../components/explore/Contact";

export default function ExplorePortal() {
  const [activeTab, setActiveTab] = useState("about");
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation Links definition
  const navItems = [
    { id: "about", label: "About" },
    { id: "events", label: "Events" },
    { id: "lectures", label: "Guest Lectures" },
    { id: "gallery", label: "Gallery" },
    { id: "schedule", label: "Schedule" },
    { id: "sponsors", label: "Sponsors" },
    { id: "team", label: "Team" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    // Listen to custom cross-component registration signals
    const handleOpenReg = (e) => {
      setIsRegisterOpen(true);
    };

    window.addEventListener("open-registration", handleOpenReg);
    return () => window.removeEventListener("open-registration", handleOpenReg);
  }, []);

  // Scroll to top when changing tabs to ensure nice entry
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render the current subpage based on state
  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return <About />;
      case "events":
        return <Events />;
      case "lectures":
        return <Lectures />;
      case "gallery":
        return <TelescopeGallery />;
      case "schedule":
        return <Schedule />;
      case "sponsors":
        return <Sponsors />;
      case "team":
        return <Team />;
      case "contact":
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <div className={styles.exploreWrapper}>
      {/* Universal Space Background Canvas */}
      <SpaceBackground />

      {/* Floating Glass Navigation Console */}
      <header className={styles.header}>
        <Link href="/" className={`${styles.logo} heading-space`}>
          NSSC '26
        </Link>

        {/* Desktop Navbar */}
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`${styles.navLink} ${
                activeTab === item.id ? styles.navLinkActive : ""
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setIsRegisterOpen(true)}
            className={styles.headerBtn}
          >
            Register
          </button>
        </nav>

        {/* Mobile Hamburger toggle */}
        <button
          className={`${styles.hamburger} ${
            mobileMenuOpen ? styles.hamburgerOpen : ""
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Comms"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      <nav
        className={`${styles.mobileMenu} ${
          mobileMenuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabChange(item.id)}
            className={`${styles.mobileNavLink} ${
              activeTab === item.id ? styles.mobileNavLinkActive : ""
            }`}
          >
            {item.label}
          </button>
        ))}
        <button
          onClick={() => {
            setMobileMenuOpen(false);
            setIsRegisterOpen(true);
          }}
          className={styles.headerBtn}
          style={{ width: "100%", marginTop: "20px", padding: "14px" }}
        >
          Register
        </button>
      </nav>

      {/* Main active subpage content console */}
      <main className={styles.main}>{renderContent()}</main>

      {/* Registration Console */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
}
