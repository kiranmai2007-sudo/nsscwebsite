"use client";

import { useEffect, useRef } from "react";

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Resize handler
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    // Mouse interactive coordinates
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      mouse.targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Star generation
    const starCount = 200;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 2 + 0.1, // depth
        size: Math.random() * 1.5 + 0.5,
        color: `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`,
        twinkle: Math.random() * 0.05 + 0.01,
        alpha: Math.random(),
      });
    }

    // Nebulae (cosmic dust clouds)
    const nebulae = [
      {
        x: canvas.width * 0.2,
        y: canvas.height * 0.3,
        r: Math.min(canvas.width, canvas.height) * 0.4,
        color1: "rgba(112, 0, 255, 0.12)",
        color2: "rgba(0, 0, 0, 0)",
        vx: 0.15,
        vy: 0.08,
      },
      {
        x: canvas.width * 0.8,
        y: canvas.height * 0.7,
        r: Math.min(canvas.width, canvas.height) * 0.5,
        color1: "rgba(0, 242, 254, 0.08)",
        color2: "rgba(0, 0, 0, 0)",
        vx: -0.1,
        vy: -0.12,
      },
      {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        r: Math.min(canvas.width, canvas.height) * 0.45,
        color1: "rgba(255, 0, 127, 0.06)",
        color2: "rgba(0, 0, 0, 0)",
        vx: 0.05,
        vy: -0.05,
      },
    ];

    // Render loop
    const render = () => {
      // Clear canvas with space black fade
      ctx.fillStyle = "#03000a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Dampen mouse move for organic easing
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Draw Stars (Solid black background with stars)
      stars.forEach((star) => {
        // Twinkle stars
        star.alpha += star.twinkle;
        if (star.alpha > 1 || star.alpha < 0.2) {
          star.twinkle = -star.twinkle;
        }

        // Parallax star position shifts based on mouse coordinates
        // Deep stars (small z) move slower, near stars (large z) move faster
        const drawX = star.x - mouse.x * star.z;
        const drawY = star.y - mouse.y * star.z;

        // Wraparound edge checks
        let actualX = drawX;
        let actualY = drawY;
        if (actualX < 0) actualX += canvas.width;
        if (actualX > canvas.width) actualX -= canvas.width;
        if (actualY < 0) actualY += canvas.height;
        if (actualY > canvas.height) actualY -= canvas.height;

        ctx.beginPath();
        ctx.arc(actualX, actualY, star.size * star.z, 0, Math.PI * 2);
        ctx.fillStyle = star.color.replace(/[\d.]+\)$/, `${star.alpha * (star.z / 2)})`);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}
