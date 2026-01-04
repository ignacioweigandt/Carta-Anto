"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface JasminFlowerProps {
  onComplete?: () => void;
}

export default function JasminFlower({ onComplete }: JasminFlowerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<SVGEllipseElement[]>([]);

  useGSAP(() => {
    // Timeline para la animación de los pétalos
    const tl = gsap.timeline({
      onComplete: () => {
        // Pequeña pausa antes de llamar onComplete
        gsap.delayedCall(0.5, () => {
          if (onComplete) onComplete();
        });
      }
    });

    // Animar cada pétalo uno por uno
    petalsRef.current.forEach((petal, index) => {
      tl.fromTo(
        petal,
        {
          scale: 0,
          opacity: 0,
          transformOrigin: "center center",
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "back.out(1.7)",
        },
        index * 0.08 // Stagger: cada pétalo aparece 0.08s después del anterior
      );
    });

    // Animación del centro de la flor
    tl.fromTo(
      ".flower-center",
      {
        scale: 0,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.3" // Empieza un poco antes de que terminen los pétalos
    );

    // Efecto de brillo final
    tl.to(".flower-glow", {
      opacity: 0.6,
      duration: 0.8,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1,
    });

  }, { scope: containerRef });

  // Generar los pétalos en círculo (24 pétalos)
  const petals = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 360) / 24;
    const radians = (angle * Math.PI) / 180;
    const distance = 80;
    // Redondear a 2 decimales para evitar hydration mismatch
    const x = Math.round((150 + Math.cos(radians) * distance) * 100) / 100;
    const y = Math.round((150 + Math.sin(radians) * distance) * 100) / 100;

    return {
      id: i,
      x,
      y,
      rotation: angle + 90,
    };
  });

  return (
    <div ref={containerRef} className="flex items-center justify-center">
      <svg
        width="300"
        height="300"
        viewBox="0 0 300 300"
        className="drop-shadow-2xl"
      >
        {/* Glow effect */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="petalGradient">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#fff8f0" />
            <stop offset="100%" stopColor="#ffe4d6" />
          </radialGradient>
          <radialGradient id="centerGradient">
            <stop offset="0%" stopColor="#fff9c4" />
            <stop offset="100%" stopColor="#ffd54f" />
          </radialGradient>
        </defs>

        {/* Círculo de resplandor */}
        <circle
          className="flower-glow"
          cx="150"
          cy="150"
          r="120"
          fill="url(#petalGradient)"
          opacity="0"
          filter="url(#glow)"
        />

        {/* Pétalos */}
        {petals.map((petal) => (
          <ellipse
            key={petal.id}
            ref={(el) => {
              if (el) petalsRef.current[petal.id] = el;
            }}
            cx={petal.x}
            cy={petal.y}
            rx="25"
            ry="45"
            fill="url(#petalGradient)"
            stroke="#f5e6d3"
            strokeWidth="1.5"
            transform={`rotate(${petal.rotation} ${petal.x} ${petal.y})`}
            opacity="0"
            filter="url(#glow)"
          />
        ))}

        {/* Centro de la flor */}
        <circle
          className="flower-center"
          cx="150"
          cy="150"
          r="28"
          fill="url(#centerGradient)"
          stroke="#f9a825"
          strokeWidth="2"
          opacity="0"
        />

        {/* Detalles del centro */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * 360) / 12;
          const radians = (angle * Math.PI) / 180;
          const x1 = 150 + Math.cos(radians) * 15;
          const y1 = 150 + Math.sin(radians) * 15;
          const x2 = 150 + Math.cos(radians) * 22;
          const y2 = 150 + Math.sin(radians) * 22;

          return (
            <line
              key={`detail-${i}`}
              className="flower-center"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#f57f17"
              strokeWidth="1.5"
              opacity="0"
            />
          );
        })}
      </svg>
    </div>
  );
}
