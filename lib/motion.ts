export const TRANSITIONS = {
  fast: { duration: 0.15, ease: [0.4, 0, 0.2, 1] as const },
  normal: { duration: 0.2, ease: [0.4, 0, 0.2, 1] as const },
  slow: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const },
  spring: { type: 'spring' as const, stiffness: 400, damping: 30 },
};

export const VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
  },
  slideLeft: {
    initial: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
} as const;

export const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.15 },
  },
};
