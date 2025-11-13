"use client";
import React from "react";
import { motion } from "framer-motion";

const services = [
  { img: "https://lepure.in/cdn/shop/files/Group_13258_2.png?v=1748971219", title: "Corporate & Bulk Gifting" },
  { img: "https://lepure.in/cdn/shop/files/Group_13259.png?v=1748971219", title: "Contract Manufacturing" },
  { img: "https://lepure.in/cdn/shop/files/Group_13260_1.png?v=1748971219", title: "White-Label Production" },
  { img: "https://lepure.in/cdn/shop/files/Group_13261.png?v=1748971219", title: "Signature Retail Collections" },
  { img: "https://lepure.in/cdn/shop/files/Group_13273.png?v=1748971219", title: "Supply for HORECA industry" },
  { img: "https://lepure.in/cdn/shop/files/Group_13274.png?v=1748971219", title: "Tailored Personal Gifting" },
  { img: "https://lepure.in/cdn/shop/files/Group_13275.png?v=1748971219", title: "Occasion-Specific Gifting" },
  { img: "https://lepure.in/cdn/shop/files/Group_13276.png?v=1748971219", title: "Thematic & Concept-Driven Gifting" },
  { img: "https://lepure.in/cdn/shop/files/Group_13277.png?v=1748971219", title: "Private Label Collaborations" },
  { img: "https://lepure.in/cdn/shop/files/Group_13277_4df4e98b-2790-48dc-b712-425e0e7beb52.png?v=1749545965", title: "Institutional Supply Programs" },
];

export default function Services() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFEEB2] via-[#FFE7C2] to-[#FFF2DB]">
      <div className="max-w-7xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm text-[#5A3A2E] uppercase tracking-widest mb-2"
        >
          What We Do
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#B16A3F] mb-12"
        >
          Our Services
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 justify-items-center">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 sm:gap-4"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#C2703D]/20 rounded-full flex items-center justify-center shadow-md hover:shadow-xl transition-transform duration-300">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-10/12 h-10/12 object-contain"
                />
              </div>
              <p className="text-center text-xs sm:text-sm md:text-base text-[#5A3A2E]">
                {service.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
