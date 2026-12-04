import { useRef } from "react"
import { MapPin } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

export function QuoteHeader() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const k = reduce ? 0 : 1
  const circleY = useTransform(scrollYProgress, [0, 1], [0, 220 * k])
  const ringY = useTransform(scrollYProgress, [0, 1], [0, -140 * k])
  const dotsY = useTransform(scrollYProgress, [0, 1], [0, 90 * k])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 70 * k])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40 * k])

  return (
    <header ref={ref} className="relative overflow-hidden rounded-xl bg-secondary text-secondary-foreground print:rounded-none" data-oid="20abe4d866" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="pointer-events-none absolute inset-0 print:transform-none!" style={{ y: circleY }} data-oid="17628cc278" data-oid-style-dynamic="y">
        <div className="pointer-events-none absolute -right-40 -top-48 size-[560px] rounded-full bg-primary" data-oid="fa2c9e74c0" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0 print:transform-none!" style={{ y: ringY }} data-oid="c18c5338ec" data-oid-style-dynamic="y">
        <div className="pointer-events-none absolute -bottom-36 right-[34%] size-[300px] rounded-full border-[48px] border-accent/30" data-oid="cc88ca66cb" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0 print:transform-none!" style={{ y: dotsY }} data-oid="bbbcf96e03" data-oid-style-dynamic="y">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-1/2 bg-[radial-gradient(var(--accent)_1px,transparent_1.5px)] bg-[length:22px_22px] opacity-20" data-oid="19324c4c57" />
      </motion.div>
      <div className="pointer-events-none absolute bottom-ds-xl left-ds-3xl right-[46%] border-t-2 border-dashed border-accent/50" data-oid="f68fdf9f07" />

      <div className="relative grid gap-ds-2xl p-ds-xl md:p-ds-3xl lg:grid-cols-12" data-oid="bfb3d6c510">
        <div className="flex flex-col justify-between gap-ds-2xl lg:col-span-7" data-oid="1aaeb23564">
          <div className="flex items-center gap-ds-sm" data-oid="ae75ca952b">
            <span className="size-2 rounded-full bg-accent" data-oid="bcc9f05f1e" />
            <p className="type-label uppercase text-accent" data-oid="2320e5e554">Presupuesto comercial · Diseño y marketing</p>
          </div>
          <motion.div className="print:transform-none!" style={{ y: titleY }} data-oid="0084aee509" data-oid-style-dynamic="y">
          <div data-oid="c466c3f911">
            <h1 className="type-display text-[96px] leading-[0.85] md:text-[168px]" data-oid="bf25c32106">XEITO</h1>
            <p className="mt-ds-md type-heading text-[32px] font-light italic text-accent" data-oid="435222bfd4">Diseño con Maña</p>
          </div>
          </motion.div>
          <p className="flex items-center gap-ds-sm type-body text-secondary-foreground/70" data-oid="475dec0a90">
            <MapPin className="size-4 text-accent" data-oid="07af7b04a8" />
            Villavicencio, Meta, Colombia
          </p>
        </div>

        <motion.div className="lg:col-span-5 print:transform-none!" style={{ y: cardY }} data-oid="bd878b5896" data-oid-style-dynamic="y">
        <div className="rounded-xl bg-background p-ds-xl text-foreground shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] lg:col-span-5" data-oid="0a2fd7f7b9">
          <div className="grid grid-cols-2 gap-ds-md border-b border-border pb-ds-lg" data-oid="6c5d2a4e75">
            <div data-oid="703f510708">
              <p className="type-label uppercase text-muted-foreground" data-oid="868bac81bf">Presupuesto N.º</p>
              <p className="mt-ds-xs type-heading text-[22px] text-primary" data-oid="c38d63953e">XEITO-2026-01</p>
            </div>
            <div className="ds-field" data-oid="c2e164fd61">
              <label htmlFor="quote-date" className="type-label uppercase text-muted-foreground" data-oid="a246062cc7">Fecha</label>
              <input id="quote-date" className="ds-input" placeholder="__/__/2026" data-oid="ea16647a98" />
            </div>
          </div>
          <p className="mt-ds-lg type-label uppercase text-secondary" data-oid="63f2170cf9">Datos del cliente</p>
          <div className="mt-ds-md grid gap-ds-md" data-oid="ddc07c8fcb">
            <div className="ds-field" data-oid="3d1858de58">
              <label htmlFor="client-name" className="ds-field-label" data-oid="7c5aa0dd51">Nombre del contacto o empresa</label>
              <input id="client-name" className="ds-input" placeholder="Nombre o razón social" data-oid="8a3201e3ac" />
            </div>
            <div className="grid grid-cols-2 gap-ds-md" data-oid="7f9c7400ad">
              <div className="ds-field" data-oid="b01013a67c">
                <label htmlFor="client-nit" className="ds-field-label" data-oid="d257276698">NIT / C.C.</label>
                <input id="client-nit" className="ds-input" placeholder="000.000.000-0" data-oid="0b8f4061a4" />
              </div>
              <div className="ds-field" data-oid="5c70c0cd09">
                <label htmlFor="client-type" className="ds-field-label" data-oid="ed4af892a4">Tipo de proyecto</label>
                <input id="client-type" className="ds-input" placeholder="Ej. Identidad de marca" data-oid="2fd9c78373" />
              </div>
            </div>
          </div>
        </div>
        </motion.div>
      </div>
    </header>
  )
}
