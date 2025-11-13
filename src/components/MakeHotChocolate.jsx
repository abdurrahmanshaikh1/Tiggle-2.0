import React from "react";
import { motion } from "framer-motion";

const MakeHotChocolate = () => {
  const steps = [
    {
      title: "Step 1: Heat the Milk",
      description:
        "Pour 200ml of milk into a pan and warm it gently on medium heat — don’t let it boil!",
      img: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
    },
    {
      title: "Step 2: Add Tiggle Mix",
      description:
        "Add 2 tbsp of Tiggle Hot Chocolate Mix and stir until it blends smoothly.",
      img: "https://cdn-icons-png.flaticon.com/512/3213/3213785.png",
    },
    {
      title: "Step 3: Whisk & Serve",
      description:
        "Whisk until it’s frothy, pour into your favorite mug, and enjoy the cozy vibe!",
      img: "https://cdn-icons-png.flaticon.com/512/415/415733.png",
    },
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-b from-[#FFF1D9] via-[#FFE1B3] to-[#6a3d1a] text-[#2e1d17]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-20 text-[#3b2b26]"
        >
          How We Make <span className="text-[#C2703D]">Hot Chocolate</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-lg text-[#5a3a2e] mb-16 max-w-3xl mx-auto"
        >
          Crafted with love, our process brings out the true essence of rich
          cocoa — smooth, aromatic, and perfectly comforting.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-[#FFF1D9]/80 backdrop-blur-md border border-[#FFE1B3]/40 rounded-2xl p-8 shadow-md hover:shadow-[#C2703D]/40 hover:scale-105 transition-transform"
            >
              <img
                src={step.img}
                alt={step.title}
                className="w-16 h-16 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2 text-[#C2703D]">
                {step.title}
              </h3>
              <p className="text-[#5a3a2e] text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MakeHotChocolate;
