"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import about1 from "@/public/about1.jpeg";
import about2 from "@/public/about2.jpeg";
import about3 from "@/public/about3.jpeg";

export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="about"
      className={`relative py-24 text-center overflow-hidden transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50 to-white -z-10"></div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-orange-600 mb-6">
        About <span className="text-gray-800">VFilms</span>
      </h2>
      <p className="max-w-3xl mx-auto text-gray-700 text-lg leading-relaxed mb-12">
        At <span className="font-semibold text-orange-600">VFilms</span>, every frame tells a story. 
        Our team of passionate storytellers, directors, and editors brings cinematic 
        experiences to life — blending creativity, technology, and human emotion. 
        Whether it’s commercials, documentaries, or short films, we transform visions into visuals 
        that inspire and move audiences.
      </p>

      {/* Grid Images */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={about1}
            alt="Film shoot on set"
            className="object-cover w-full h-80 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center text-white text-lg font-semibold">
            Creative Direction
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={about2}
            alt="Director at work"
            className="object-cover w-full h-80 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center text-white text-lg font-semibold">
            Production Excellence
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={about3}
            alt="Editing studio"
            className="object-cover w-full h-80 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center text-white text-lg font-semibold">
            Post Production
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16">
        <a
          href="#portfolio"
          className="inline-block bg-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-orange-700 hover:scale-105 transition-transform duration-300"
        >
          Explore Our Work
        </a>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-300/20 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
