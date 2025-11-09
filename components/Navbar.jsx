"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow when scrolling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Enable smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Smooth scroll handler for same-page navigation
  const handleScroll = (id) => {
    setOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else if (id === "home") {
      // If "home" section isn't found, scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-4">
        {/* Brand */}
        <h1
          className="text-2xl md:text-3xl font-extrabold text-orange-600 tracking-wide cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          VFilms
        </h1>

        {/* Hamburger Menu */}
        <button
          className="md:hidden text-2xl focus:outline-none text-orange-700"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Nav Links */}
        <ul
          className={`absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent flex flex-col md:flex-row items-center gap-6 py-4 md:py-0 border-t md:border-0 transition-all duration-300 ease-in-out ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible md:opacity-100 md:visible"
          }`}
        >
          {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
            <li
              key={item}
              className="cursor-pointer text-gray-700 font-medium hover:text-orange-600 transition-all duration-200 relative group"
              onClick={() => handleScroll(item.toLowerCase())}
            >
              <span className="px-2 py-1">{item}</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
