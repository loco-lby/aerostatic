"use client";

import { FractalsShaders } from "@/components/ui/shadcn-io/fractals-shaders";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      <FractalsShaders
        speed={0.15}
        iterations={4}
        colorShift={0.2}
        brightness={0.4}
        zoom={1.5}
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="px-5 py-2 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-xs md:text-sm text-white/70 font-light tracking-[0.3em] lowercase"
        >
          coming soon
        </motion.span>
      </div>
    </div>
  );
}
