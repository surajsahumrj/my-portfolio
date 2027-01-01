import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export const CursorGlow = () => {
  const prefersReducedMotion = useReducedMotion();
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorActive = useMotionValue(0);

  const glowX = useSpring(mouseX, { stiffness: 80, damping: 18, mass: 0.2 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 18, mass: 0.2 });
  const opacity = useSpring(cursorActive, { stiffness: 80, damping: 18, mass: 0.2 });

  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    const onMove = (event: PointerEvent) => {
      mouseX.set(event.clientX - 56);
      mouseY.set(event.clientY - 56);
      cursorActive.set(1);
    };
    const onLeave = () => cursorActive.set(0);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, cursorActive]);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <motion.div
      style={{
        background: "radial-gradient(circle, rgba(94, 234, 212, 0.22) 0%, transparent 68%)",
        x: glowX,
        y: glowY,
        opacity: opacity,
      }}
      className="pointer-events-none fixed z-[10050] h-28 w-28 rounded-full blur-2xl cursor-blend top-0 left-0"
    />
  );
};
