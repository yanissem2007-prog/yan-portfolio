import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

function AnimatedButton({ children, href, to, variant = 'primary', className = '' }) {
  const styles = {
    primary:
      'border border-white/30 bg-ivory text-ink shadow-[0_18px_40px_rgba(243,239,232,0.16)]',
    secondary:
      'border border-white/12 bg-white/[0.05] text-ivory',
    ghost: 'border border-transparent bg-transparent text-white/70 hover:text-ivory',
  };

  const baseClassName = `group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-fluid transition duration-300 ${styles[variant]} ${className}`;
  const content = (
    <>
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
      <span className="relative z-10">{children}</span>
      <ArrowUpRight className="relative z-10 h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  if (to) {
    return (
      <MotionLink
        to={to}
        className={baseClassName}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </MotionLink>
    );
  }

  const isHttpLink = href?.startsWith('http');

  return (
    <motion.a
      href={href}
      className={baseClassName}
      target={isHttpLink ? '_blank' : undefined}
      rel={isHttpLink ? 'noreferrer' : undefined}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.a>
  );
}

export default AnimatedButton;
