import React from "react";
import { FaXTwitter, FaDiscord, FaTelegram, FaEnvelope } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer id="contact" className="w-full bg-gray-900 text-white py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-6">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          DegenVerse
        </h1>

        {/* Social Icons */}
        <div className="flex gap-6">
          <a
            href="#"
            className="p-3 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-green-400/40"
          >
            <FaXTwitter size={22} />
          </a>

          <a
            href="#"
            className="p-3 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-indigo-400/40"
          >
            <FaDiscord size={22} />
          </a>

          <a
            href="#"
            className="p-3 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-cyan-400/40"
          >
            <FaTelegram size={22} />
          </a>

          <a
            href="mailto:example@email.com"
            className="p-3 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-red-400 hover:to-orange-500 transition-all duration-300 shadow-lg hover:shadow-red-400/40"
          >
            <FaEnvelope size={22} />
          </a>
        </div>

        {/* Bottom Text */}
        <p className="text-sm text-gray-400 tracking-wide">
          © {new Date().getFullYear()} DegenVerse — Built for the degen world.
        </p>
      </div>
    </footer>
  );
}
