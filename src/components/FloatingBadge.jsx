import { motion } from 'framer-motion';

function FloatingBadge({ label, value, className = '' }) {
  return (
    <motion.div
      className={`absolute z-10 hidden rounded-[20px] border border-white/10 bg-black/45 px-4 py-3 shadow-glow backdrop-blur-xl md:block ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <p className="text-[10px] uppercase tracking-fluid text-white/40">{label}</p>
      <p className="mt-1 text-sm font-semibold text-ivory">{value}</p>
    </motion.div>
  );
}

export default FloatingBadge;
