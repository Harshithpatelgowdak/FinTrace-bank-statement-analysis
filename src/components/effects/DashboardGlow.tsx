"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

export default function DashboardGlow({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 180,
    damping: 25,
  });

  const y = useSpring(mouseY, {
    stiffness: 180,
    damping: 25,
  });

  function handleMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="relative overflow-hidden rounded-[32px]"
    >
      <motion.div
        style={{
          left: x,
          top: y,
        }}
        className="
        pointer-events-none
        absolute
        h-[420px]
        w-[420px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-[#D4AF37]/10
        blur-[120px]
        "
      />

      {children}
    </div>
  );
}