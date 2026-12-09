import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

// Single place to ask "should I animate?". Components import this instead of
// touching matchMedia directly.
export const useReducedMotion = () => !!useFramerReducedMotion()
