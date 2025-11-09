export default function Services() {
  const services = [
    {
      title: "Video Production",
      desc: "Full-cycle production — from scripting to post-editing, crafted for impact.",
      icon: "🎬",
      bg: "from-orange-100 to-orange-200",
    },
    {
      title: "Photography",
      desc: "Capturing perfect moments that tell stories beyond words.",
      icon: "📸",
      bg: "from-pink-100 to-pink-200",
    },
    {
      title: "Brand Campaigns",
      desc: "Creative campaigns that connect audiences with your brand identity.",
      icon: "🚀",
      bg: "from-yellow-100 to-yellow-200",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-white via-orange-50 to-white text-center px-6 md:px-20">
      <h2 className="text-4xl font-bold text-orange-600 mb-12 relative inline-block">
        Our Services
        <span className="block w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
        {services.map((s) => (
          <div
            key={s.title}
            className={`relative p-8 bg-gradient-to-br ${s.bg} rounded-3xl shadow-lg 
              transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group`}
          >
            {/* Floating Icon */}
            <div
              className="text-6xl mb-6 transition-transform duration-500 group-hover:-translate-y-2"
              aria-hidden="true"
            >
              {s.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-semibold text-gray-800 mb-3 relative inline-block after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-orange-500 after:left-0 after:-bottom-1 after:transition-all group-hover:after:w-full">
              {s.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">{s.desc}</p>

            {/* Subtle Glow on hover */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 group-hover:bg-orange-400 transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
