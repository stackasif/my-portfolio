import { motion } from "framer-motion";

export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f45b0a] font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-[#f45b0a]" />
      {children}
    </span>
  );
}
