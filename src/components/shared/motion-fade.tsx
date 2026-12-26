"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionFadeProps = {
  children: ReactNode;
  className?: string;
};

export function MotionFade({ children, className }: MotionFadeProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
