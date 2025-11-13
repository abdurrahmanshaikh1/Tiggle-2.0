"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const slugify = (text) =>
  text.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-").replace(/[^\w-]/g, "");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "SHOP",
    "TIGGLE'S STORY",
    "READ ARTICLES",
    "BULK ORDERS",
    "TIGGLE JUNIOR (NEW)",
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#4b2e05]/90 backdrop-blur-md shadow-lg"
          : "bg-gradient-to-r from-[#6b3f16] via-[#8b5e3c] to-[#c9915b] shadow-lg rounded-md mx-10 mt-5 p-1"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} className="h-10 cursor-pointer">
          <img
            className="h-full w-auto"
            src="https://thetiggle.com/wp-content/uploads/2021/06/tiggle-logo.svg"
            alt="Tiggle"
          />
        </motion.div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={i}
              href={`#${slugify(item)}`}
              className="relative group text-[#FFE6B5] text-sm font-medium cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-[#FFDFA1] to-[#FFB347] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Desktop button */}
        <motion.button
          whileHover={{
            y: [-2, 0, -2],
            boxShadow: "0 8px 20px rgba(255,165,50,0.6)",
          }}
          whileTap={{ y: 0 }}
          transition={{ duration: 0.4, repeat: Infinity, repeatType: "mirror" }}
          className="hidden md:inline-block px-6 py-2 bg-gradient-to-r from-[#A6613B] to-[#D6A77A] text-white rounded-full font-medium text-sm shadow-lg hover:from-[#C78B5A] hover:to-[#E1B089] transition-all cursor-pointer"
        >
          Order Hot Choco
        </motion.button>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#FFE6B5] focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#6b3f16]/90 backdrop-blur-md shadow-lg rounded-xl mt-2 mx-10 px-6 py-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={`#${slugify(item)}`}
                className="text-[#FFE6B5] text-base font-medium cursor-pointer hover:text-[#FFDFA1] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="mt-2 px-6 py-2 bg-[#A6613B] text-white rounded-full font-medium text-sm hover:bg-[#C78B5A] transition-colors cursor-pointer">
              Order Now
            </button>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
