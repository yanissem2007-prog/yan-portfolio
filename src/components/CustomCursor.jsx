import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isEnabled, setIsEnabled] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const cursorX = useMotionValue(-120);
  const cursorY = useMotionValue(-120);
  const dotX = useSpring(cursorX, { stiffness: 520, damping: 34, mass: 0.2 });
  const dotY = useSpring(cursorY, { stiffness: 520, damping: 34, mass: 0.2 });
  const ringX = useSpring(cursorX, { stiffness: 240, damping: 28, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 240, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updateState = () => setIsEnabled(mediaQuery.matches);

    updateState();

    const handlePointerMove = (event) => {
      cursorX.set(event.clientX - 8);
      cursorY.set(event.clientY - 8);
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateState);
    } else {
      mediaQuery.addListener(updateState);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);

      if (mediaQuery.addEventListener) {
        mediaQuery.removeEventListener('change', updateState);
      } else {
        mediaQuery.removeListener(updateState);
      }
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!isEnabled || prefersReducedMotion) {
    return null;
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[60] h-10 w-10 rounded-full border border-white/20 bg-white/[0.03] mix-blend-screen"
        style={{ x: ringX, y: ringY, scale: isPressed ? 0.8 : 1 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[61] h-4 w-4 rounded-full bg-ivory"
        style={{ x: dotX, y: dotY, scale: isPressed ? 0.75 : 1 }}
      />
    </>
  );
}

export default CustomCursor;
