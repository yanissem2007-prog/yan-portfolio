import { motion } from 'framer-motion';

function EditorialImage({
  src,
  alt,
  label,
  caption,
  objectPosition = 'center',
  backdropWords = [],
  className = '',
  frameClassName = '',
  imageClassName = '',
  backdropClassName = '',
}) {
  return (
    <motion.div
      className={`group relative isolate overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] shadow-glow ${className}`}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_36%)]" />
      <div className="absolute inset-0 bg-noise opacity-15 mix-blend-soft-light" />
      <div className="absolute inset-0 p-5 md:p-7">
        <div className="flex h-full flex-col justify-between">
          <div className={`space-y-1 text-right font-display text-[clamp(2.4rem,8vw,7.4rem)] leading-none tracking-[-0.08em] text-white/[0.08] ${backdropClassName}`}>
            {backdropWords.map((word) => (
              <div key={word}>{word}</div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-4 text-[10px] uppercase tracking-fluid text-white/38">
            <span>{label}</span>
            <span className="max-w-[220px] text-right leading-relaxed">{caption}</span>
          </div>
        </div>
      </div>
      <div className={`absolute inset-y-5 left-[10%] right-5 overflow-hidden rounded-[24px] border border-white/10 bg-black/30 md:inset-y-6 md:left-[19%] md:right-6 ${frameClassName}`}>
        <motion.img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0 ${imageClassName}`}
          style={{ objectPosition }}
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/18 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/10" />
      </div>
    </motion.div>
  );
}

export default EditorialImage;
