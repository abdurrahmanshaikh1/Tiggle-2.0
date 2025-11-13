import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 25 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const over = (e) => {
      if (e.target.closest("a, button, .card")) setHovered(true);
    };
    const out = (e) => {
      if (e.target.closest("a, button, .card")) setHovered(false);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  if (isTouchDevice) return null;

  const size = 55;

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] top-0 left-0"
        style={{
          width: size,
          height: size,
          x: springX,
          y: springY,
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          scale: clicking ? 0.9 : hovered ? 1.2 : 1,
          rotate: hovered ? -5 : 0,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      >
        <img
          src="/chocolate1.png"
          alt="chocolate cursor"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            userSelect: "none",
          }}
        />
      </motion.div>

      <AnimatePresence>
        {clicking && (
          <motion.div
            className="fixed pointer-events-none z-[9998] top-0 left-0 rounded-full border-[2px]"
            style={{
              width: size,
              height: size,
              x: springX,
              y: springY,
              borderColor: "rgba(100,60,20,0.5)",
              transform: "translate(-50%, -50%)",
            }}
            initial={{ scale: 1, opacity: 0.4 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
