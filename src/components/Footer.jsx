import { motion } from "framer-motion";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import SocialFooterBlock from "./SocialFooterBlock";

const instagramImages = [
  "https://imgs.search.brave.com/dqKTRCPXXyPIG5Ut_hpdKpj4M7CN8zOxm63Q2JeTVg0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL1Mv/YXBsdXMtbWVkaWEt/bGlicmFyeS1zZXJ2/aWNlLW1lZGlhL2E2/MThlMTU3LWMwNTkt/NDEzMC05YzEwLTQ5/OGU3ZDczM2RhMi5f/X0NSMCwwLDE1MDgs/MTg4N19QVDBfU1gz/NjJfVjFfX18uanBn",
  "https://imgs.search.brave.com/xPkuBK494wmPXJOC4cNmlC7scQL-BRBEn8jmRdMLAPI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kaWdl/c3QuaWltYi5hYy5p/bi93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NC8wMi90aWdnbGUt/c2hhcmstdGFuay5q/cGc"
];
const links = {
  useful: [
    { label: "Shop", url: "#" },
    { label: "Bulk Orders", url: "#" },
    { label: "Our Story", url: "#" },
    { label: "Contact Us", url: "#" },
    { label: "Read Tiggle Blog", url: "#" },
    { label: "How to Make Hot Chocolate", url: "#" },
  ],
  policy: [
    { label: "Terms of Service", url: "#" },
    { label: "Delivery & Refund Policy", url: "#" },
    { label: "Privacy Policy", url: "#" },
    { label: "Message on WhatsApp", url: "#" },
    { label: "Upvote your favourite idea", url: "#" },
  ]
};

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, type: "spring" }
};

export default function SimpleFooter() {
  return (
    <footer className="w-full bg-[#3B180F] text-[#ffecdd] border-t-4 border-[#a17456] pt-10 pb-5 px-3 md:px-12 relative">
      {/* Brand/CTA */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 max-w-7xl mx-auto">
        <motion.div {...fadeIn} className="flex flex-col items-start md:items-start gap-3">
          <img src="https://thetiggle.com/wp-content/uploads/2021/06/tiggle-logo.svg" alt="tiggle" className="w-38 mb-2"/>
          <span className="text-2xl font-bold tracking-wide">Hot Chocolate</span>
          <motion.button
            whileHover={{ scale: 1.06, backgroundColor: "#eb6b38" }}
            className="mt-2 px-7 py-2 rounded-xl bg-[#FF6F33] font-semibold text-white shadow transition"
          >
            I Want This
          </motion.button>
        </motion.div>

        {/* Useful Links */}
        <motion.div {...fadeIn} className="flex flex-row gap-14 justify-center">
          <div>
            <div className="font-bold mb-2 text-lg text-[#ffd7b2]">Useful Links</div>
            <div className="flex flex-col gap-1">
              {links.useful.map(link => (
                <a key={link.label} href={link.url} className="hover:underline hover:text-[#FFB085]">{link.label}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="font-bold mb-2 text-lg text-[#ffd7b2]">Policy Links</div>
            <div className="flex flex-col gap-1">
              {links.policy.map(link => (
                <a key={link.label} href={link.url} className="hover:underline hover:text-[#FFB085]">{link.label}</a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Instagram Section */}
        {/* <motion.div {...fadeIn}
          className="flex flex-col items-center gap-2"
        >
          <div className="font-bold text-lg text-[#ffc197] mb-2">Let's connect with our Socials</div>
          <div className="flex gap-2">
              <AiFillInstagram />
              <FaXTwitter />
              <FaLinkedin />
              <FaYoutube />

              </div>
        </motion.div> */}
        <SocialFooterBlock />
      </div>

      {/* Bottom Section */}
      <div className="mt-10 pt-5 flex flex-col md:flex-row items-center justify-between gap-2 text-[#fddeb8] text-[15px] max-w-7xl mx-auto">
        <span>
          <b>Tiggle (TM)</b> © 2021 | Made by humans, just like you!
        </span>
        <span>
          The best hot chocolate ever. Period.
        </span>
      </div>
      {/* Scroll-to-top button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-[#ffe6d9] border-2 border-[#fddeb8] text-[#ae6e3c] shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M12 5L5 12M12 5l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </motion.button>
    </footer>
  );
}
