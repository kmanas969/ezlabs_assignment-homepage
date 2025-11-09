"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required.";
    else if (formData.name.length < 3) newErrors.name = "Name must be at least 3 characters.";

    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!validateEmail(formData.email)) newErrors.email = "Invalid email format.";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!validatePhone(formData.phone)) newErrors.phone = "Phone must be 10 digits.";

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty.";
    else if (formData.message.length < 10) newErrors.message = "Message must be at least 10 characters long.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!validateForm()) {
      setStatus("⚠️ Please correct the errors and try again.");
      return;
    }

    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("✅ Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setErrors({});
      } else {
        setStatus("❌ Submission failed. Please try again later.");
      }
    } catch {
      setStatus("⚠️ Network error. Please check your connection.");
    }

    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-orange-50 text-center relative overflow-hidden">
      <h2 className="text-4xl font-bold mb-4 text-orange-700 relative inline-block">
        Contact Us
        <span className="absolute left-1/2 -bottom-2 w-16 h-1 bg-orange-600 -translate-x-1/2 rounded-full"></span>
      </h2>
      <p className="text-gray-600 mb-10">We’d love to hear from you! Fill out the form below and we’ll get in touch soon.</p>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto flex flex-col gap-5 bg-white shadow-lg rounded-2xl p-8 border border-orange-100 transition-transform duration-300 hover:scale-[1.02]"
      >
        {/* Name */}
        <div className="text-left">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`p-3 border rounded-md w-full focus:outline-none focus:ring-2 transition-all duration-200 ${
              errors.name ? "border-red-500 focus:ring-red-400" : "focus:ring-orange-500"
            }`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="text-left">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`p-3 border rounded-md w-full focus:outline-none focus:ring-2 transition-all duration-200 ${
              errors.email ? "border-red-500 focus:ring-red-400" : "focus:ring-orange-500"
            }`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="text-left">
          <input
            type="text"
            name="phone"
            placeholder="Your Phone (10 digits)"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={`p-3 border rounded-md w-full focus:outline-none focus:ring-2 transition-all duration-200 ${
              errors.phone ? "border-red-500 focus:ring-red-400" : "focus:ring-orange-500"
            }`}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* Message */}
        <div className="text-left">
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`p-3 border rounded-md w-full focus:outline-none focus:ring-2 transition-all duration-200 ${
              errors.message ? "border-red-500 focus:ring-red-400" : "focus:ring-orange-500"
            }`}
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-orange-600 text-white py-2.5 rounded-full hover:bg-orange-700 active:scale-95 transition-transform duration-200 shadow-md"
        >
          Send Message
        </button>
      </form>

      {status && (
        <p
          className={`mt-6 text-lg font-medium transition-opacity duration-500 ${
            status.includes("✅")
              ? "text-green-600"
              : status.includes("⚠️")
              ? "text-yellow-600"
              : "text-red-600"
          }`}
        >
          {status}
        </p>
      )}

      {/* Decorative circles */}
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-orange-200 rounded-full opacity-30 blur-2xl"></div>
      <div className="absolute -top-20 -right-20 w-52 h-52 bg-orange-100 rounded-full opacity-30 blur-2xl"></div>

      {/* Copyright */}
      <p className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold text-orange-600">VFilms</span>. All rights reserved.
      </p>
    </section>
  );
}
