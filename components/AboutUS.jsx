"use client";
import Image from "next/image";
import creativity from "@/public/about3.jpeg";
import precision from "@/public/precision.jpeg";
import collaboration from "@/public/collaboration.jpeg";

export default function AboutUs() {
  const values = [
    {
      title: "Creativity",
      desc: "We push boundaries with unique concepts and striking visuals that leave lasting impressions.",
      img: creativity,
      color: "from-pink-500 to-orange-400",
    },
    {
      title: "Precision",
      desc: "Every frame, transition, and edit is refined with meticulous detail and storytelling clarity.",
      img: precision,
      color: "from-indigo-500 to-blue-400",
    },
    {
      title: "Collaboration",
      desc: "Our strength lies in teamwork — uniting visionaries, creators, and clients in one creative mission.",
      img: collaboration,
      color: "from-green-500 to-emerald-400",
    },
  ];

  return (
    <section
      id="about-us"
      className="relative py-24 bg-gradient-to-b from-white to-orange-50 text-center overflow-hidden"
    >
      {/* 🔹 Subtle Background Accent */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-200/30 blur-3xl rounded-full -z-10"></div>

      {/* 🔹 Section Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-orange-600 mb-6">
        Our <span className="text-gray-800">Core Values</span>
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-16">
        At <span className="font-semibold text-orange-600">VFilms</span>, we believe that creativity,
        precision, and collaboration form the soul of every unforgettable story we tell.
      </p>

      {/* 🔹 Values Grid */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {values.map((v, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            {/* Image */}
            <div className="relative w-full h-64 overflow-hidden">
              <Image
                src={v.img}
                alt={v.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${v.color} opacity-50 group-hover:opacity-30 transition-opacity duration-500`}
              ></div>
            </div>

            {/* Text Content */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-orange-600 mb-3">{v.title}</h3>
              <p className="text-gray-700 leading-relaxed">{v.desc}</p>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/40 flex items-center justify-center text-white text-lg font-semibold transition-opacity duration-500">
              {v.title}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-300/20 blur-3xl rounded-full -z-10"></div>
    </section>
  );
}
