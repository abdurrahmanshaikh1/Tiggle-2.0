import { motion } from "framer-motion";
import React from "react";

export default function Ingredients() {
  const features = [
    {
      img: "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/baf0541a-6ff8-4c61-a215-8fb44f20e8f7.png",
      title: "Organic Ingredients",
      description: "Sourced from sustainable farms around the world",
    },
    {
      img: "https://imgs.search.brave.com/cb3htbfWOkI5OJm0rq7Jw5pKlA-YvD9eHp_lnqhddsA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9FQ09NL0RlZmF1/bHQvMjAyMy85LzM0/NTc0MjQ3NC9TWi9N/RC9YTy84NDk5ODky/L2FtYXpvbi10aHVt/Ym5haWxzLTMtMDEt/MTAwMHgxMDAwLmpw/Zw",
      title: "Artisan Crafted",
      description: "Each piece handmade with meticulous attention to detail",
    },
    {
      img: "https://user-gen-media-assets.s3.amazonaws.com/gemini_images/62ecd4c5-002d-4086-b814-3cdcc224d40c.png",
      title: "Award Winning",
      description: "Recognized globally for our exceptional quality",
    },
    {
      img: "https://imgs.search.brave.com/VKbkJqf3dN7AUpPpp7aK0dA8ghQdrtHaJHS47-m6V9Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGV0/aWdnbGUuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzA2/L1dlYnNpdGUtc2xp/ZGVzLTA1LXNjYWxl/ZC5qcGc",
      title: "Premium Packaging",
      description: "Beautifully designed for gifting and collecting",
    },
  ];

  return (
    <section className="py-24 px-6  bg-gradient-to-b from-#FFF293 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
      <motion.h2
  initial={{ opacity: 0, y: 20, scale: 0.95 }}  
  whileInView={{ opacity: 1, y: 0, scale: 1 }} 
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="text-4xl md:text-5xl font-extrabold text-center mb-10 
             text-transparent bg-clip-text 
             bg-gradient-to-r from-[#C2703D] via-[#E4A85F] to-[#D49A6A]"
>
  Why <span className="italic">Tiggle</span> is Your Chocolate Fix
</motion.h2>



        {/* Feature images */}
        <div className="w-full h-100 mb-5  rounded-md overflow-hidden">
            <img className="w-full h-full object-center" src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/b9c5285e-8205-4b01-8ebc-d07fd7726f74.png" alt="" />
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-6 rounded-xl bg-red/50 border border-gray-300 dark:border-gray-600 hover:border-red-500 dark:hover:border-red-400 shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 rounded overflow-hidden">
                <img src={feature.img} alt="" />
                
              </div>
              <h3 className="text-lg font-bold mb-2 text-green-700 dark:text-red-300">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
