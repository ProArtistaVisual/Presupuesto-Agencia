import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"

export function ParallaxBackdrop() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const smooth = useSpring(scrollY, { stiffness: 120, damping: 30, mass: 0.4 })

  const slow = useTransform(smooth, (v) => (reduce ? 0 : v * -0.08))
  const mid = useTransform(smooth, (v) => (reduce ? 0 : v * -0.22))
  const fast = useTransform(smooth, (v) => (reduce ? 0 : v * -0.4))
  const spin = useTransform(smooth, (v) => (reduce ? 0 : v * 0.04))

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden" aria-hidden="true" data-oid="017fd06807" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: slow }} data-oid="3c01e674e8" data-oid-style-dynamic="y">
        <div className="absolute -left-48 top-[38vh] size-[620px] rounded-full bg-primary/10 blur-3xl" data-oid="70aad4bb1a" />
        <div className="absolute -right-40 top-[120vh] size-[700px] rounded-full bg-accent/20 blur-3xl" data-oid="a816ee964c" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: mid, rotate: spin }} data-oid="c7a4f83968" data-oid-style-dynamic="y,rotate">
        <div className="absolute right-[6%] top-[70vh] size-[360px] rounded-full border-[56px] border-secondary/5" data-oid="372ad7c058" />
        <div className="absolute left-[4%] top-[160vh] size-[240px] rounded-full border-[40px] border-primary/10" data-oid="e11d94bd68" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: fast }} data-oid="29378b612a" data-oid-style-dynamic="y">
        <div className="absolute left-[2%] top-[90vh] h-[420px] w-[280px] bg-[radial-gradient(var(--primary)_1.5px,transparent_2px)] bg-[length:24px_24px] opacity-25" data-oid="bb24229fb0" />
        <div className="absolute right-[3%] top-[190vh] h-[360px] w-[260px] bg-[radial-gradient(var(--secondary)_1.5px,transparent_2px)] bg-[length:24px_24px] opacity-15" data-oid="5ebd12b508" />
        <div className="absolute left-[46%] top-[140vh] size-4 rounded-full bg-accent" data-oid="928363a434" />
        <div className="absolute left-[12%] top-[230vh] size-3 rounded-full bg-primary" data-oid="82b2ca846c" />
      </motion.div>
    </div>
  )
}
