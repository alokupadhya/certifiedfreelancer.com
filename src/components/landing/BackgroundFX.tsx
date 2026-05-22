import { motion } from "framer-motion";

export function BackgroundFX() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid animate-grid opacity-60" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      {/* glowing orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />
      {/* floating geometric shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-24 right-1/4 h-20 w-20 rounded-2xl border border-primary/30"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 left-1/4 h-12 w-12 rotate-45 border border-primary/20"
      />
    </div>
  );
}
