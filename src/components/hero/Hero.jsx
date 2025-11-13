"use client";
import video from "../../assets/video.mp4";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[37rem] md:min-h-[52rem] flex items-center justify-center bg-gradient-to-b from-[#FFF1DA] via-[#FFE7B3] to-[#FFDFA1] rounded shadow-[0_10px_60px_rgba(165,110,45,0.15)]">

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          poster="/poster.jpg"
          className="w-full h-full object-cover brightness-90"
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Floating bubbles */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-xl"
            style={{
              width: 50 + Math.random() * 80,
              height: 50 + Math.random() * 80,
              bottom: -100,
              left: `${(i + 1) * 9}%`,
              background: 'radial-gradient(circle, rgba(185,122,86,0.25), rgba(255,230,181,0.25))',
            }}
            animate={{
              y: [0, -700],
              opacity: [0, 0.3, 0],
              scale: [0.8, 1, 0.9],
            }}
            transition={{
              duration: 25 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "loop",
              delay: i * 2,
            }}
          />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-[2] text-center px-5 md:px-0 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                     bg-gradient-to-r from-[#C2703D] via-[#E4A85F] to-[#D49A6A] drop-shadow-lg"
        >
          Taste the Art of <span className="italic">Hot Chocolate</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-5 text-base sm:text-lg md:text-xl text-[#FFF4E1] drop-shadow-md"
        >
          Crafted with care, sourced ethically, and blended to perfection — every sip is a story of warmth and joy.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-[#9C5A2C] to-[#DDA15E] shadow-lg hover:shadow-xl hover:brightness-110 transition-all"
        >
          Shop Now
        </motion.button>
      </div>

      {/* Top glow */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white/60 via-[#FFF1DA]/50 to-transparent blur-2xl" />
    </section>
  );
};

export default Hero;
