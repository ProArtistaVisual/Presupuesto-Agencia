import type { RefObject } from "react"
import { useReducedMotion, useScroll, useTransform } from "framer-motion"

/** Returns a y offset that drifts from +distance to -distance while the target crosses the viewport. */
export function useParallax(ref: RefObject<HTMLElement | null>, distance: number) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  return useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance])
}
