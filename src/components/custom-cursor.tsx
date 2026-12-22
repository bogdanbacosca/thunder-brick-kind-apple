import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.45 };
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
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-2 rounded-full bg-magenta mix-blend-difference"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] size-10 rounded-full border border-ink/30 bg-transparent"
        style={{ x: lagX, y: lagY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovering ? 1.55 : 1,
          borderColor: hovering ? "#e1066b" : "rgba(20,18,16,0.3)",
          backgroundColor: hovering ? "rgba(225,6,107,0.08)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      />
    </>
  );
}
