"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import mandala from "@/public/mandala.png";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className={`relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden transition-all duration-1000 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{
        background:
          "radial-gradient(circle at top right, #fff0e6 0%, #fff 60%)",
      }}
    >
      {/* 🔸 Mandala Background */}
      <div className="absolute top-[60px] right-[-40px] w-[500px] h-[500px] opacity-80 -z-10 animate-spin-slow pointer-events-none overflow-hidden">
        <Image
          src={mandala}
          alt="Mandala Background"
          fill
          className="object-contain select-none"
          priority
        />
      </div>

      {/* 🔸 Floating Icons */}
      <div className="absolute text-4xl opacity-50 select-none pointer-events-none">
        <span className="absolute top-[20%] left-[15%] animate-float-slow">🎬</span>
        <span className="absolute top-[70%] right-[20%] animate-float-medium">🎥</span>
        <span className="absolute bottom-[25%] left-[40%] animate-float-fast">⭐</span>
      </div>

      {/* 🔸 Hero Content */}
      <h2 className="text-lg uppercase tracking-widest text-orange-500 font-semibold mb-3">
        A Production House by Visionaries
      </h2>

      <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#1b2942]">
        <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
          VFilms
        </span>
      </h1>

      <p className="mt-6 text-lg sm:text-xl max-w-2xl text-[#333] leading-relaxed">
        <span className="font-serif italic text-[#0f3255]">
          Stories that move hearts and minds.
        </span>
        <br /> A creative film studio where imagination becomes reality.
      </p>

      {/* 🔸 Inspirational Quote */}
      <blockquote className="mt-6 text-md sm:text-lg text-[#555] italic max-w-xl border-l-4 border-orange-500 pl-4">
        “Every frame we create holds a universe of emotions waiting to unfold.”
      </blockquote>

      {/* 🔸 Buttons */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button
          onClick={() => scrollToSection("work")}
          className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Explore Work
        </button>

        <button
          onClick={() => scrollToSection("contact")}
          className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-50 transition-all duration-300"
        >
          Contact Us
        </button>
      </div>

      {/* 🔸 Gradient Divider */}
      <div className="mt-12 w-32 h-1 bg-gradient-to-r from-orange-500 via-red-400 to-orange-500 rounded-full"></div>

      {/* 🔸 Scroll Indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-sm text-gray-500 animate-bounce"
        onClick={() => scrollToSection("work")}
      >
        <span>Scroll Down</span>
        <div className="w-[1px] h-6 bg-gray-400 mt-1"></div>
      </div>

      {/* 🔸 Soft Glow */}
      <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-200 rounded-full opacity-20 blur-3xl -z-10 animate-glow-pulse"></div>

      {/* 🔸 Animations */}
      <style jsx>{`
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spinSlow 90s linear infinite;
        }

        @keyframes glowPulse {
          0% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.05);
          }
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
        }
        .animate-glow-pulse {
          animation: glowPulse 6s ease-in-out infinite;
        }

        /* Floating emojis */
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes floatMedium {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-25px); }
        }
        @keyframes floatFast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-35px); }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: floatMedium 4s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: floatFast 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
