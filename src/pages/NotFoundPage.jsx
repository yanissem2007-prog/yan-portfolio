import { motion } from 'framer-motion';
import AnimatedButton from '../components/AnimatedButton';

function NotFoundPage() {
  return (
    <motion.main
      className="section-shell flex min-h-screen flex-col items-start justify-center py-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <span className="eyebrow">404</span>
      <h1 className="mt-5 max-w-[720px] font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] tracking-[-0.08em] text-ivory">
        This page is outside the portfolio frame.
      </h1>
      <p className="mt-5 max-w-[520px] text-base leading-7 text-white/60">
        The route does not exist in the current project. Use the main portfolio to continue browsing the experience.
      </p>
      <AnimatedButton to="/" className="mt-8">
        Back Home
      </AnimatedButton>
    </motion.main>
  );
}

export default NotFoundPage;
