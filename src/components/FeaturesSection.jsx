import { motion } from "framer-motion";

const icons = [
  {
    title: "Rich Cacao",
    desc: "Pure, premium cocoa with intense flavor.",
    img: "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/6ebbf0fd-4230-4ba5-ace3-60ed82d63ce1.png",
  },
  {
    title: "Balanced Sweetness",
    desc: "Never too sweet, always just right.",
    img: "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/59a07260-cdd5-4c5c-bd7f-9a030536b1da.png",
  },
  {
    title: "Farm Sourced",
    desc: "Beans traced from sustainable farms.",
    img: "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/37593957-66b6-4f3d-abf7-25329d33f154.png",
  },
];

const cardVariants = {
  offscreen: { opacity: 0, y: 60 },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.3, duration: 0.9 },
  },
};

export default function FeaturesSection() {
  return (
    <section className="w-full py-20 relative overflow-hidden bg-gradient-to-b from-[#FFF1DA] via-[#FFE7C2] to-[#FFF2DB]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <span className="text-[#9b6b3c] font-serif italic mb-2 text-xl tracking-wider">
          #cocoalove
        </span>

        {/* 🍫 Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", type: "spring", stiffness: 120 }}
          className="relative text-4xl md:text-5xl font-extrabold text-center mb-6 max-w-3xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#B16A3F] via-[#FFB84D] to-[#D49A6A]"
        >
          Discover Real Chocolate Joy
        </motion.h2>

        {/* 🍯 Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[#5A3A2E] text-lg max-w-4xl mb-14 leading-relaxed font-medium"
        >
          For those who crave authentic, indulgent chocolate — crafted the way it should be.
        </motion.p>

        {/* 🍫 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full relative mb-10">
          {icons.map((icon, i) => (
            <motion.div
              key={icon.title}
              className="z-10 flex flex-col items-center gap-4 bg-[#FFF8E1]/80 backdrop-blur-md border border-[#D9A86C]/40 rounded-2xl p-8 shadow-md hover:shadow-[#C2703D]/30 cursor-pointer hover:scale-105 transition-transform"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.7 }}
              variants={cardVariants}
              transition={{ delay: i * 0.2 }}
            >
              <div className="bg-white/40 p-4 rounded-full shadow-inner">
                <img src={icon.img} alt={icon.title} className="w-20 h-20 rounded-md object-contain" />
              </div>
              <span className="text-2xl font-semibold text-[#3B2B26]">{icon.title}</span>
              <span className="text-base text-[#5A3A2E] max-w-[16rem] opacity-90">{icon.desc}</span>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.a
          href="#shop"
          whileHover={{ scale: 1.1, y: -3, boxShadow: "0 10px 30px #ffc05eaa" }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="inline-block bg-gradient-to-r from-[#A6632C] to-[#EAB676] text-white font-semibold rounded-full px-10 py-4 mt-6 text-lg shadow-md hover:from-[#8B5426] hover:to-[#DCA86B]"
        >
          Shop Now &rarr;
        </motion.a>

        <span className="mt-8 font-handwriting text-lg text-[#5A3A2E] block">
          Oops! We see you’re cocoa-curious.
        </span>
      </div>
    </section>
  );
}
