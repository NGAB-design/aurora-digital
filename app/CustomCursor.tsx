
"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 180,
    damping: 22,
  });

  const springY = useSpring(mouseY, {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    const moveCursor = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement;
      setHovering(
        Boolean(
          target.closest("a, button, [role='button'], input")
        )
      );
    };

    const hideCursor = () => setVisible(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: hovering ? 54 : 34,
          height: hovering ? 54 : 34,
          borderColor: hovering ? "#c5a989" : "#9a8062",
          backgroundColor: hovering
            ? "rgba(197, 169, 137, 0.12)"
            : "rgba(154, 128, 98, 0.03)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="rounded-full border border-solid"
      />
    </motion.div>
  );
}
