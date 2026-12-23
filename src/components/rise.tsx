import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "down" | "left" | "right" | "scale" | "zoom";

export function Rise({
  children,
  className,
  delay = 0,
  y = 36,
  x = 40,
  scale = 0.94,
  rotate = 0,
  direction = "up",
  blur = false,
  spring = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  rotate?: number;
  direction?: Direction;
  blur?: boolean;
  spring?: boolean;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const initial: Record<string, number | string> = { opacity: 0 };
  const animate: Record<string, number | string> = { opacity: 1 };

  if (blur) {
    initial.filter = "blur(4px)";
    animate.filter = "blur(0px)";
  }

  switch (direction) {
    case "up":
      initial.y = y;
      animate.y = 0;
      break;
    case "down":
      initial.y = -y;
      animate.y = 0;
      break;
    case "left":
      initial.x = -x;
      animate.x = 0;
      break;
    case "right":
      initial.x = x;
      animate.x = 0;
      break;
    case "scale":
    case "zoom":
      initial.scale = scale;
      animate.scale = 1;
      break;
  }

  if (rotate) {
    initial.rotate = rotate;
    animate.rotate = 0;
  }

  const transition = spring
    ? {
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
        delay,
      }
    : {
        duration: 0.65,
        delay,
        ease,
      };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
