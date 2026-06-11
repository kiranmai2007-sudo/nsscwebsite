"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery() {

  const [selectedImage, setSelectedImage] = useState(null);

  const photos = [
    "/gallery/image1.png",
    "/gallery/image2.png",
    "/gallery/image3.png",
    "/gallery/image4.png",
    "/gallery/image5.png",
    "/gallery/image6.png",
    "/gallery/image7.png",
    "/gallery/image8.png",
    "/gallery/image9.png",
    "/gallery/image10.png",
    "/gallery/image11.png",
    "/gallery/image12.png",
  ];
   const [mouse, setMouse] = useState({
    x: 500,
    y: 300,
  });


  return (
    <main
  className="relative min-h-screen overflow-hidden bg-black"
  onMouseMove={(e) => {
  const rect = e.currentTarget.getBoundingClientRect();

  setMouse({
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  });
  }}
>

  {/* Images */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "24px",
      padding: "40px",
      position: "relative",
      zIndex: 1,
    }}
  >
    {photos.map((photo, index) => (
      <div
        key={index}
        onClick={() => setSelectedImage(photo)}
        style={{
          position: "relative",
          height: "250px",
          overflow: "hidden",
          borderRadius: "16px",
        }}
      >
        <Image
          src={photo}
          alt=""
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
    ))}
  </div>

  {/* Darkness Layer */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 50,
      pointerEvents: "none",
      background: `radial-gradient(
        circle 180px at ${mouse.x}px ${mouse.y}px,
        transparent 0px,
        transparent 170px,
        rgba(0,0,0,0.97) 200px
      )`,
    }}
  />

  {/* Telescope Ring */}
  <div
    style={{
      position: "absolute",
      zIndex: 60,
      pointerEvents: "none",
      width: "360px",
      height: "360px",
      left: mouse.x - 180,
      top: mouse.y - 180,
      border: "4px solid rgba(255,255,255,0.4)",
      borderRadius: "50%",
    }}
  />

  <div
  style={{
    position: "absolute",
    left: mouse.x - 20,
    top: mouse.y,
    width: "40px",
    height: "1px",
    background: "rgba(255,255,255,0.7)",
    zIndex: 70,
    pointerEvents: "none",
  }}
/>

<div
  style={{
    position: "absolute",
    left: mouse.x,
    top: mouse.y - 20,
    width: "1px",
    height: "40px",
    background: "rgba(255,255,255,0.7)",
    zIndex: 70,
    pointerEvents: "none",
  }}
/>

{selectedImage && (
  <div
    onClick={() => setSelectedImage(null)}
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.9)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        width: "80vw",
        height: "80vh",
      }}
    >
      <Image
        src={selectedImage}
        alt=""
        fill
        style={{
          objectFit: "contain",
        }}
      />

      <button
        onClick={() => setSelectedImage(null)}
        style={{
          position: "absolute",
          top: "-50px",
          right: "0",
          color: "white",
          fontSize: "32px",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        ✕
      </button>
    </div>
  </div>
)}


</main>
  );
}