
import React, { useState } from "react";
import { motion } from "framer-motion";


const brands = [
  {
    name: "Shark Tank India",
    logo: "https://thetiggle.com/wp-content/uploads/2025/10/images-removebg-preview.png",
    description:
      "Featured on India's top entrepreneurial show.",
    tagline:
      "Featured on Shark Tank India, Tiggle delights chocolate lovers with handcrafted, rich, and irresistibly smooth cocoa blends daily.",
    image:
      "https://user-gen-media-assets.s3.amazonaws.com/gemini_images/8aa2e2f2-cb3b-448c-9e8e-218b28c83a0e.png",
  },
  {
    name: "YourStory",
    logo: "https://thetiggle.com/wp-content/uploads/2022/02/yourstory.png",
    description:
      "Anuva Kakkar started India’s first affordable hot chocolate brand Tiggle when she was only 21 — now serving over 200,000 cups.",
    tagline:
      "YourStory celebrates Tiggle’s journey from kitchen dreams to India’s favorite affordable, sustainable handcrafted hot chocolate experience.",
    image:
      "https://user-gen-media-assets.s3.amazonaws.com/gemini_images/57f3ea70-8feb-4f6e-bf6c-97bd82840faf.png",
  },
  {
    name: "The Better India",
    logo: "https://thetiggle.com/wp-content/uploads/2022/02/thebetterindia.png",
    description:
      "23-YO brews up startup success with hot chocolate empowering organic farmers across India.",
    tagline:
      "The Better India showcases Tiggle empowering local farmers through ethical, handcrafted, and eco-friendly chocolate innovations across India.",
    image:
      "https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2022/01/Tiggle-From-Farm-to-Field-1642235955.jpg",
  },
  {
    name: "The Telegraph",
    logo: "https://thetiggle.com/wp-content/uploads/2022/02/telegraph.png",
    description:
      "Tiggle offers winter-essential hot chocolate variants with no extra sugar — made with jaggery and cinnamon.",
    tagline:
      "The Telegraph praises Tiggle’s natural hot chocolate made with jaggery and cinnamon, redefining guilt-free indulgence this winter.",
    image:
      "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/10758731-c53e-4cb7-803d-0c57fe08a651.png",
  },
  {
    name: "Josh Talks",
    logo: "https://thetiggle.com/wp-content/uploads/2022/02/joshtalks.png",
    description:
      "Empowering youth with motivational stories and life-changing talks.",
    tagline:
      "Josh Talks celebrates Tiggle’s inspiring journey of innovation, passion, and purpose that sweetened India’s startup ecosystem beautifully.",
    image:
      "https://user-gen-media-assets.s3.amazonaws.com/gemini_images/ee3826dc-087a-42fc-b79b-ae295baf38f0.png",
  },
  {
    name: "Mint",
    logo: "https://thetiggle.com/wp-content/uploads/2022/02/mint.png",
    description:
      "10 hot chocolate mixes that feel like a warm hug in a mug.",
    tagline:
      "Mint highlights Tiggle’s rich, creamy, affordable chocolate blends crafted to comfort hearts and warm every Indian home.",
    image:
      "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/21704563-7644-4850-818b-cd9136842a87.png",
  },
];


/* ---------------- Animations ---------------- */
const cardVariants = {
  hidden: (i) => ({
    opacity: 0,
    y: 30 * (i % 2 === 0 ? 1 : -1),
    scale: 0.95,
  }),
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      type: "spring",
      stiffness: 80,
      damping: 14,
      delay: i * 0.1,
    },
  }),
};

/* ---------------- Brand Card ---------------- */
function BrandCard({ brand, idx }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      custom={idx}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-2xl overflow-hidden border transform transition-all duration-500 
        ${hovered ? "scale-105 shadow-2xl" : "animate-float shadow-md"} 
        bg-gradient-to-br from-chocolate-100 to-white/70 backdrop-blur-sm`}
    >
      {/* Background Shine */}
      {hovered && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
          className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent z-10"
        />
      )}

      <div className="relative z-20 p-6 flex flex-col items-start gap-3 min-h-[250px]">
        {/* --- BEFORE HOVER CONTENT --- */}
        {!hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full text-center flex flex-col items-center justify-center h-full"
          >
            <div className="h-16 w-16 flex items-center justify-center rounded-full bg-white/60 border border-white/10 mb-3 drop-shadow-sm">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="max-h-12 object-contain"
              />
            </div>
            <h3 className="text-lg font-bold text-chocolate-800">
              {brand.name}
            </h3>
            <p className="text-sm text-chocolate-500 mt-1">
              {brand.tagline}
            </p>
            {/* <p className="text-xs text-chocolate-400 mt-2 italic">
              Hover to see full details
            </p> */}
          </motion.div>
        )}

        {/* --- AFTER HOVER CONTENT --- */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="w-full h-40 object-cover rounded-lg mb-3 border border-white/20"
            />
            <p className="text-sm text-chocolate-700 mb-2 leading-snug">
              {brand.description}
            </p>
            <a
              href="#"
              className="inline-block px-4 py-2 text-xs font-semibold rounded-full bg-chocolate-700 text-white shadow-md hover:bg-chocolate-800 transition-transform hover:scale-105"
            >
              Read More
            </a>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}

/* ---------------- Showcase Section ---------------- */
export default function BrandsShowcase() {
  return (
    <section className="w-full min-h-screen py-16 px-6 md:px-12 bg-chocolate-50 overflow-hidden">
  {/* Heading with animated gradient shimmer */}
<motion.h2
  initial={{ opacity: 0, y: -40, scale: 0.9 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
    type: "spring",
    stiffness: 120,
  }}
  className="relative text-3xl md:text-5xl font-extrabold text-center mb-8 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-chocolate-800 via-amber-600 to-chocolate-700 drop-shadow-[0_4px_6px_rgba(0,0,0,0.25)]"
>
  <motion.span
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "linear",
    }}
    className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-[length:200%_200%] bg-clip-text text-transparent"
  >
    What’s the Buzz in the Town?
  </motion.span>

  {/* ✨ Floating cocoa particle effect */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(10)].map((_, i) => (
      <motion.span
        key={i}
        className="absolute w-1.5 h-1.5 bg-amber-500/70 rounded-full blur-[1px]"
        initial={{
          x: Math.random() * 300 - 150,
          y: Math.random() * 50 - 20,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0.4, 1, 0],
        }}
        transition={{
          duration: 3 + Math.random() * 2,
          delay: Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
</motion.h2>

{/* Subheading */}
<motion.p
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="max-w-3xl mx-auto text-center text-base md:text-lg text-chocolate-700/90 mb-10 leading-relaxed font-medium"
>
  Discover our most talked-about chocolate brand features across India’s leading platforms. 
  Hover a card to explore more sweetness.
</motion.p>


      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {brands.map((b, i) => (
          <BrandCard key={b.name} brand={b} idx={i} />
        ))}
      </motion.div>
    </section>
  );
}
