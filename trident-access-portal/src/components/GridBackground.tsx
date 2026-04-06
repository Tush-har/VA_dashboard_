import { motion } from "framer-motion";

const GridBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-bg)" }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, hsl(217 91% 60%), transparent 70%)",
          top: "10%",
          left: "15%",
        }}
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-72 h-72 rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, hsl(263 70% 58%), transparent 70%)",
          bottom: "15%",
          right: "10%",
        }}
        animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scan line effect */}
      <motion.div
        className="absolute left-0 right-0 h-px opacity-10"
        style={{
          background: "linear-gradient(90deg, transparent, hsl(217 91% 60%), transparent)",
        }}
        animate={{ top: ["-5%", "105%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default GridBackground;
