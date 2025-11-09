"use client";

import { useEffect, useState } from "react";

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      title: "Documentary Film",
      img: "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
      desc: "Capturing real stories with cinematic precision.",
    },
    {
      title: "Brand Ad Campaign",
      img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
      desc: "Creative ad campaigns that elevate your brand’s voice.",
    },
    {
      title: "Music Video",
      img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      desc: "Vibrant visuals that sync perfectly with rhythm and emotion.",
    },
    {
      title: "Short Film",
      img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
      desc: "Telling short stories that leave long impressions.",
    },
    {
      title: "Corporate Video",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5xk9E4HwtP-yahnVRpkAO2hqhuKb8IjBFYA&s",
      desc: "Professional visuals that represent your business identity.",
    },
    {
      title: "Behind The Scenes",
      img: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa",
      desc: "A glimpse of our creative process and team in action.",
    },
  ];

  return (
    <section
      id="portfolio"
      className={`py-16 bg-gradient-to-b from-orange-50 to-white text-center px-6 md:px-20 transition-all duration-700 ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <h2 className="text-4xl font-semibold text-orange-600 mb-12">
        Our Portfolio
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end text-left p-6">
              <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
              <p className="text-gray-200 text-sm">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
