"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25 });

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

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[9999]"
      style={{
        width: 50,
        height: 50,
        x: springX,
        y: springY,
        translateX: -25,
        translateY: -25,
      }}
      animate={{
        scale: clicking ? 0.9 : 1,
        rotate: clicking ? 10 : 0,
        opacity: 1,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
    >
      <img
        src="/chocolate1.png"
        alt="chocolate cursor"
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </motion.div>
  );
};

export default CustomCursor;
