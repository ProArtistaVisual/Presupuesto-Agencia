import type { ReactNode } from "react"
import { motion } from "framer-motion"

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
}

export function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div className="print:opacity-100! print:transform-none!" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} data-oid="4568e5e405" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
      {children}
    </motion.div>
  )
}
