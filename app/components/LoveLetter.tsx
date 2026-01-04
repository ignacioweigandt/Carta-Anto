"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BraceletExchange from "./BraceletExchange";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LoveLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useGSAP(() => {
    // Animación de entrada del sobre/carta
    const tl = gsap.timeline();

    tl.fromTo(
      ".letter-paper",
      {
        y: 100,
        opacity: 0,
        rotateX: -15,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );

    // Animación del título
    tl.fromTo(
      ".letter-title",
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.6"
    );

    // Animación de la fecha
    tl.fromTo(
      ".letter-date",
      {
        opacity: 0,
        x: -20,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.4"
    );

    // Animación de los párrafos con stagger
    tl.fromTo(
      ".letter-paragraph",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Animación de la firma
    tl.fromTo(
      ".letter-signature",
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.2)",
      },
      "-=0.2"
    );

    // Animación de los corazones flotantes
    gsap.to(".floating-heart", {
      y: -20,
      duration: 2,
      ease: "power1.inOut",
      stagger: 0.3,
      yoyo: true,
      repeat: -1,
    });

    gsap.to(".floating-heart", {
      x: 10,
      duration: 1.5,
      ease: "sine.inOut",
      stagger: 0.2,
      yoyo: true,
      repeat: -1,
    });

    // Animación del botón de canje
    tl.fromTo(
      ".exchange-button",
      {
        opacity: 0,
        y: 30,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.4)",
      },
      "-=0.2"
    );

    // Efecto de pulso en el botón
    gsap.to(".exchange-button", {
      scale: 1.05,
      duration: 1.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    // Brillo de las monedas en el botón
    gsap.to(".coin-icon", {
      rotateY: 360,
      duration: 2,
      ease: "none",
      repeat: -1,
    });

  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 py-12 px-4 relative overflow-hidden"
    >
      {/* Corazones flotantes decorativos */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="floating-heart absolute top-20 left-[10%] text-rose-300 text-4xl opacity-20">
          ♥
        </div>
        <div className="floating-heart absolute top-40 right-[15%] text-pink-300 text-3xl opacity-20">
          ♥
        </div>
        <div className="floating-heart absolute bottom-32 left-[20%] text-red-300 text-3xl opacity-20">
          ♥
        </div>
        <div className="floating-heart absolute top-60 right-[25%] text-rose-400 text-2xl opacity-20">
          ♥
        </div>
      </div>

      {/* Papel de la carta */}
      <div className="letter-paper max-w-3xl mx-auto bg-gradient-to-b from-amber-50 to-orange-50 rounded-lg shadow-2xl p-8 md:p-12 border border-amber-200 relative">
        {/* Decoración de esquinas */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-rose-300 rounded-tl-lg"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-rose-300 rounded-tr-lg"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-rose-300 rounded-bl-lg"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-rose-300 rounded-br-lg"></div>

        {/* Contenido de la carta */}
        <div className="space-y-8">
          {/* Título */}
          <h1 className="letter-title text-4xl md:text-5xl font-serif text-center text-rose-900 opacity-0">
            Para el amor de mi vida
          </h1>

          {/* Fecha */}
          <p className="letter-date text-right text-rose-700 font-serif italic opacity-0">
            4 de Enero, 2026
          </p>

          {/* Separador decorativo */}
          <div className="flex justify-center">
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-rose-300 to-transparent"></div>
          </div>

          {/* Contenido de la carta - Puedes personalizar estos párrafos */}
          <div className="space-y-6 text-gray-800 font-serif text-lg leading-relaxed">
            <p className="letter-paragraph opacity-0">
            Hola, mi amor
            </p>

            <p className="letter-paragraph opacity-0">
              ¡Felices dos años! Parece que pasó mucho
              tiempo y, a la vez, tan poco. Siempre me gusta recordar esos
              primeros momentos, cuando todo empezaba. Esa nostalgia me
              llena de felicidad, porque nunca imaginé que nos llevaría hasta
              acá: dos años de relación, tantas cosas vividas y muchísimas
              más por vivir. Con proyectos, sueños y también miedos.
            </p>

            <p className="letter-paragraph opacity-0">
            Agradezco todos los días a la mujer que tengo a mi lado, que
            me acompaña, me mima y me entiende. Gracias por eso. Me
            siento profundamente amado, y eso es lo más importante.
            </p>

            <p className="letter-paragraph opacity-0">
            Sé que este año fue muy difícil para los dos; nos puso a prueba
            tanto a cada uno por separado como a nosotros juntos. Pero
            acá estamos, luchando y siguiendo adelante. Para mí, todo
            hubiera sido mucho más difícil sin vos. Me allanaste el camino
            durante este año y te lo voy a agradecer de por vida. Sé que las
            cosas buenas ya van a venir, porque nos las merecemos.
            </p>

            <p className="letter-paragraph opacity-0">
            Te amo con todo mi corazón, Antonella.
            </p>

            <p className="letter-paragraph opacity-0">
            Ahora es momento de cortar esta pulsera que nos acompañó
            durante este año y ponernos una nueva. Me encanta este ritual,
            y espero que lo sigamos repitiendo por mucho tiempo más.
            </p>
          </div>

          {/* Firma */}
          <div className="letter-signature text-right space-y-2 opacity-0">
            <p className="text-2xl font-serif text-rose-900">
              Con todo mi amor,
            </p>
            <p className="text-3xl font-serif italic text-rose-800">
              Nacho
            </p>
          </div>

          {/* Decoración final */}
          <div className="flex justify-center pt-6">
            <div className="text-6xl text-rose-400 opacity-50">♥</div>
          </div>
        </div>
      </div>

      {/* Mensaje adicional */}
      <div className="text-center mt-12 space-y-2">
        <p className="text-rose-700 font-serif italic text-sm">
          24 pétalos • 24 meses • Un amor infinito
        </p>
      </div>

      {/* Botón de canje de pulsera */}
      <div className="flex justify-center mt-12">
        <button
          onClick={() => setIsModalOpen(true)}
          className="exchange-button relative bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-600 hover:via-yellow-600 hover:to-amber-600 text-white font-serif text-lg md:text-xl py-4 px-8 rounded-full shadow-xl transition-all transform hover:shadow-2xl active:scale-95 opacity-0 overflow-hidden group"
        >
          {/* Efecto de brillo animado */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>

          <div className="relative flex items-center gap-3">
            {/* Icono de moneda */}
            <span className="coin-icon inline-block text-2xl">🪙</span>
            <span>Cambiar las Pulseras aqui</span>
            <span className="coin-icon inline-block text-2xl">🪙</span>
          </div>
        </button>
      </div>

      {/* Modal de canje */}
      <BraceletExchange
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
