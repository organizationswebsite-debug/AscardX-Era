import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'zoom';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) => {
  const initial =
    direction === 'left'
      ? { opacity: 0, x: -18 }
      : direction === 'right'
        ? { opacity: 0, x: 18 }
        : direction === 'down'
          ? { opacity: 0, y: -16 }
          : direction === 'zoom'
            ? { opacity: 0, scale: 0.97, y: 12 }
            : { opacity: 0, y: 18 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
