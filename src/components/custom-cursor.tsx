import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 380, mass: 0.35 };
  const lagX = useSpring(mouseX, springConfig);
  const lagY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (reduce) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, label, [data-cursor]"
      );
      setHovering(!!interactive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [reduce, mouseX, mouseY]);

  if (!enabled || reduce) return null;

  return (
    <>
      {/* Core dot — high contrast, always visible */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-3.5 rounded-full bg-magenta shadow-[0_0_0_2px_rgba(255,255,255,0.9),0_0_12px_rgba(225,6,107,0.55)]"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0.7 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
      {/* Lagging ring — thicker, brighter, scales on hover */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] size-12 rounded-full border-[2.5px] border-magenta/80 bg-magenta/10"
        style={{ x: lagX, y: lagY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovering ? 1.45 : 1,
          borderColor: hovering ? "#e1066b" : "rgba(225, 6, 107, 0.75)",
          backgroundColor: hovering ? "rgba(225, 6, 107, 0.18)" : "rgba(225, 6, 107, 0.08)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />
    </>
  );
}
