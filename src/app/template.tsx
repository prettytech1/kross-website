"use client";

import { motion } from "framer-motion";

/** Page transition: a short rise-and-fade each time the route changes. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      id="main"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.main>
  );
}
