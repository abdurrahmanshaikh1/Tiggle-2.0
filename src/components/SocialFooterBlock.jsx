import { motion } from "framer-motion";
import { AiFillInstagram } from "react-icons/ai";
import { FaXTwitter, FaLinkedin, FaYoutube } from "react-icons/fa6";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, type: "spring" }
};

export default function SocialFooterBlock() {
  const socials = [
    {
      name: "Instagram",
      url: "https://instagram.com/thetiggle",
      icon: <AiFillInstagram />,
      color: "#ffa87c"
    },
    {
      name: "Twitter",
      url: "https://twitter.com/",
      icon: <FaXTwitter />,
      color: "#ffe0c4"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/thetiggle?utm_source=chatgpt.com",
      icon: <FaLinkedin />,
      color: "#bdeccc"
    },
    {
      name: "YouTube",
      url: "https://youtube.com/",
      icon: <FaYoutube />,
      color: "#ff7b7b"
    }
  ];

  return (
    <motion.div
      {...fadeIn}
      className="flex flex-col items-center gap-4 bg-[#3B180F] py-10 mb-10"
    >
      <div className="font-bold text-xl text-[#ffc197] mb-1 tracking-wide">
        Let's connect with our Socials
      </div>
      <div className="flex gap-7 justify-center">
        {socials.map(({ url, icon, name, color }) => (
          <motion.a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title={name}
            whileHover={{
              y: -6,
              scale: 1.23,
              color,
              textShadow: `0 2px 24px ${color}`,
              boxShadow: `0 4px 18px ${color}90`,
              transition: { type: "spring", stiffness: 300, damping: 17 }
            }}
            className="text-[2.3rem] hover:scale-125 cursor-pointer transition-all duration-200 text-[#e6bf99] drop-shadow-md focus:outline-none"
          >
            {icon}
          </motion.a>
        ))}
      </div>
      <div className="mt-3 text-sm text-[#ffe2d7] font-medium">
        Follow us for chocolate, updates, and more!
      </div>
    </motion.div>
  );
}
