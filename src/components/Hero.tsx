import { motion, useReducedMotion } from 'motion/react';

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="hero"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h1 className="hero__title">Noteboard</h1>
      <p className="hero__subtitle">
        Pin ideas to your wall. Color-code them. Come back anytime.
      </p>
    </motion.header>
  );
}
