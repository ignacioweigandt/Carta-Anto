"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import JasminFlower from "./JasminFlower";

gsap.registerPlugin(useGSAP);

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFlowerComplete = () => {
    // Cuando la flor termina de animarse, fade out de la pantalla de carga
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
      onComplete: onLoadingComplete,
    });
  };

  useGSAP(() => {
    // Fade in inicial de la pantalla de carga
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" }
    );

    // Animación del texto
    gsap.fromTo(
      ".loading-text",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out",
      }
    );

    // Animación suave del subtexto
    gsap.fromTo(
      ".loading-subtext",
      {
        opacity: 0,
      },
      {
        opacity: 0.7,
        duration: 1,
        delay: 0.6,
        ease: "power2.out",
      }
    );
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50"
    >
      <div className="text-center space-y-8">
        <JasminFlower onComplete={handleFlowerComplete} />

        <div className="space-y-2">
          <h2 className="loading-text text-2xl font-serif text-rose-900 opacity-0">
            Cargando...
          </h2>
          <p className="loading-subtext text-sm text-rose-700 opacity-0">
            24 pétalos, 24 meses de amor
          </p>
        </div>
      </div>
    </div>
  );
}
