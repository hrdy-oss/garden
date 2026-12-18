export const fadeIn = { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }
export const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: 'easeOut' as const } }
export const stagger = { animate: { transition: { staggerChildren: 0.08 } } }
export const hoverLift = { whileHover: { y: -4 }, transition: { duration: 0.2 } }
