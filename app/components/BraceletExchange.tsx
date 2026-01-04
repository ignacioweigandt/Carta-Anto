"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface BraceletExchangeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BraceletExchange({ isOpen, onClose }: BraceletExchangeProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const coin1Ref = useRef<HTMLDivElement>(null);
  const coin2Ref = useRef<HTMLDivElement>(null);
  const braceletRef = useRef<HTMLDivElement>(null);
  const [hasExchanged, setHasExchanged] = useState(false);

  useGSAP(() => {
    if (!isOpen) return;

    // Animación de entrada del overlay
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    );

    // Animación de entrada del modal desde abajo con bounce
    gsap.fromTo(
      modalRef.current,
      {
        y: "100%",
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.4)",
      }
    );

    // Animación de las monedas flotando
    gsap.to([coin1Ref.current, coin2Ref.current], {
      y: -10,
      duration: 1.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.3,
    });

    // Efecto de rotación sutil de las monedas
    gsap.to([coin1Ref.current, coin2Ref.current], {
      rotateY: 360,
      duration: 3,
      ease: "none",
      repeat: -1,
      stagger: 0.5,
    });

    // Efecto de brillo en las monedas
    gsap.to(".coin-shine", {
      opacity: 0.8,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.4,
    });

  }, { scope: modalRef, dependencies: [isOpen], revertOnUpdate: true });

  const handleExchange = () => {
    if (hasExchanged) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setHasExchanged(true);
      }
    });

    // Ocultar el botón
    tl.to(".exchange-btn", {
      opacity: 0,
      scale: 0.8,
      duration: 0.3,
      ease: "power2.in",
    });

    // Las monedas vuelan hacia la pulsera
    tl.to([coin1Ref.current, coin2Ref.current], {
      x: 0,
      y: -200,
      scale: 0.3,
      duration: 1,
      ease: "power2.in",
      stagger: 0.1,
    }, "-=0.2");

    // Las monedas desaparecen
    tl.to([coin1Ref.current, coin2Ref.current], {
      opacity: 0,
      scale: 0,
      duration: 0.3,
      stagger: 0.1,
    }, "-=0.3");

    // La pulsera brilla y aparece
    tl.fromTo(
      braceletRef.current,
      {
        scale: 0.8,
        opacity: 0,
        filter: "brightness(1)",
      },
      {
        scale: 1.2,
        opacity: 1,
        filter: "brightness(1.5)",
        duration: 0.5,
        ease: "back.out(1.7)",
      }
    );

    // Efecto de partículas/estrellas alrededor
    tl.to(".star-particle", {
      scale: 1.5,
      opacity: 1,
      duration: 0.4,
      stagger: 0.05,
    }, "-=0.3");

    tl.to(".star-particle", {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
    });

    // La pulsera vuelve a tamaño normal con brillo
    tl.to(braceletRef.current, {
      scale: 1,
      filter: "brightness(1) drop-shadow(0 0 20px rgba(255, 215, 0, 0.8))",
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    });

    // Texto de éxito - ahora esto SÍ funcionará porque el elemento ya está en el DOM
    tl.fromTo(
      ".success-text",
      {
        y: 30,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.3"
    );
  };

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHasExchanged(false);
        onClose();
      },
    });

    tl.to(modalRef.current, {
      y: "100%",
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
    });

    tl.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
    }, "-=0.3");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="absolute bottom-0 left-0 right-0 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 rounded-t-3xl shadow-2xl p-8 max-h-[85vh] overflow-auto"
        style={{ transformOrigin: "bottom center" }}
      >
        {/* Botón de cerrar */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-rose-200 hover:bg-rose-300 transition-colors flex items-center justify-center text-rose-800 font-bold"
        >
          ✕
        </button>

        <div className="max-w-md mx-auto text-center space-y-8">
          {/* Título */}
          <div className="space-y-2">
            <h2 className="text-3xl font-serif text-rose-900">
              🔄 Ritual de las Pulseras
            </h2>
            <p className="text-rose-700 text-sm">
              Un año termina, una nueva pulsera comienza
            </p>
          </div>

          {/* Área de monedas y pulsera */}
          <div className="relative h-64 flex items-center justify-center">
            {/* Monedas */}
            {!hasExchanged && (
              <div className="flex gap-8">
                {/* Moneda 1 */}
                <div ref={coin1Ref} className="relative">
                  <svg width="80" height="80" viewBox="0 0 100 100">
                    <defs>
                      <radialGradient id="goldGradient1">
                        <stop offset="0%" stopColor="#ffd700" />
                        <stop offset="50%" stopColor="#ffed4e" />
                        <stop offset="100%" stopColor="#d4af37" />
                      </radialGradient>
                      <filter id="coinGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <circle cx="50" cy="50" r="45" fill="url(#goldGradient1)" filter="url(#coinGlow)" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#d4af37" strokeWidth="2" />
                    <text x="50" y="58" textAnchor="middle" fontSize="32" fill="#8b6914" fontWeight="bold">♥</text>
                    <ellipse className="coin-shine" cx="35" cy="35" rx="15" ry="20" fill="white" opacity="0.3" />
                  </svg>
                </div>

                {/* Moneda 2 */}
                <div ref={coin2Ref} className="relative">
                  <svg width="80" height="80" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="url(#goldGradient1)" filter="url(#coinGlow)" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#d4af37" strokeWidth="2" />
                    <text x="50" y="58" textAnchor="middle" fontSize="32" fill="#8b6914" fontWeight="bold">♥</text>
                    <ellipse className="coin-shine" cx="35" cy="35" rx="15" ry="20" fill="white" opacity="0.3" />
                  </svg>
                </div>
              </div>
            )}

            {/* Pulsera (aparece después del canje) */}
            <div ref={braceletRef} className="absolute opacity-0">
              <svg width="120" height="120" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="braceletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c0c0c0" />
                    <stop offset="50%" stopColor="#e8e8e8" />
                    <stop offset="100%" stopColor="#a0a0a0" />
                  </linearGradient>
                </defs>
                {/* Pulsera circular */}
                <ellipse cx="100" cy="100" rx="70" ry="65" fill="none" stroke="url(#braceletGradient)" strokeWidth="12" />
                <ellipse cx="100" cy="100" rx="60" ry="55" fill="none" stroke="#d0d0d0" strokeWidth="2" />
                {/* Detalles decorativos */}
                <circle cx="100" cy="35" r="5" fill="#ffd700" />
                <circle cx="100" cy="165" r="5" fill="#ffd700" />
                <circle cx="30" cy="100" r="5" fill="#ffd700" />
                <circle cx="170" cy="100" r="5" fill="#ffd700" />
              </svg>

              {/* Partículas de estrellas */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 360) / 8;
                const x = Math.cos((angle * Math.PI) / 180) * 80;
                const y = Math.sin((angle * Math.PI) / 180) * 80;
                return (
                  <div
                    key={i}
                    className="star-particle absolute text-2xl opacity-0"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    ✨
                  </div>
                );
              })}
            </div>

            {/* Texto de instrucción */}
            {!hasExchanged && (
              <div className="absolute bottom-0 left-0 right-0 text-center">
                <p className="text-sm text-rose-600 font-medium">
                  Tienes 2 monedas de oro
                </p>
              </div>
            )}
          </div>

          {/* Botón de canje */}
          <button
            onClick={handleExchange}
            className="exchange-btn w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-serif text-xl py-4 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95"
            style={{ display: hasExchanged ? 'none' : 'block' }}
          >
            ✨ Canjear por Nueva Pulsera ✨
          </button>

          {/* Mensaje de éxito - siempre en el DOM */}
          <div className="success-text space-y-4 opacity-0 pointer-events-none">
            <div className="text-5xl">🎉</div>
            <h3 className="text-2xl md:text-3xl font-serif text-rose-900 font-bold">
              ¡Felicidades!
            </h3>
            <p className="text-lg md:text-xl text-rose-800 font-serif">
              Canjeaste una pulsera por segundo año consecutivo
            </p>
            <div className="bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 p-4 rounded-lg border-2 border-amber-300">
              <p className="text-rose-700 font-medium">
                Un nuevo año de amor comienza con esta pulsera
              </p>
            </div>
            <p className="text-sm text-rose-600 italic">
              Cortemos la antigua y coloquemos esta nueva juntos 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
