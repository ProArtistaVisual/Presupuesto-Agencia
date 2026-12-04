import { Banknote, CalendarClock, Landmark, Smartphone } from "lucide-react"
import { useRef } from "react"
import { motion } from "framer-motion"
import { formatCOP, useAnimatedNumber } from "../../lib/quote"
import { useParallax } from "../../lib/parallax"

export function PaymentSection({ pagar }: { pagar: number }) {
  const value = useAnimatedNumber(pagar)
  const ref = useRef<HTMLElement>(null)
  const bandY = useParallax(ref, 50)
  const circleY = useParallax(ref, -70)

  return (
    <section ref={ref} className="relative isolate overflow-hidden rounded-xl bg-card p-ds-xl md:p-ds-2xl print:break-inside-avoid print:p-0" data-oid="4dc06c5a9e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: bandY }} aria-hidden="true" data-oid="b82e94a7c8" data-oid-style-dynamic="y">
        <div className="absolute -left-16 top-1/3 h-[220px] w-[70%] -rotate-3 rounded-xl bg-secondary/5" data-oid="6bba79ed28" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: circleY }} aria-hidden="true" data-oid="55930cc357" data-oid-style-dynamic="y">
        <div className="absolute -right-20 -top-16 size-[300px] rounded-full border-[44px] border-accent/20" data-oid="1848d45350" />
      </motion.div>
      <div className="grid gap-ds-2xl lg:grid-cols-12" data-oid="a4a81d5444">
        <div className="lg:col-span-4" data-oid="390afaead3">
          <p className="type-label uppercase text-primary" data-oid="32e076da61">Sección 02</p>
          <h2 className="mt-ds-xs type-heading text-[40px] font-extrabold text-secondary" data-oid="5bb4844ea4">Forma de pago</h2>
          <p className="mt-ds-md type-body text-muted-foreground" data-oid="57bc5a06bb">
            Tres cuotas calculadas sobre el total a pagar de <strong className="text-secondary" data-oid="f6c664b8ff" data-oid-text-editable="false" data-oid-text-source="expression:7d6dce6135a1|text">{formatCOP(value)} COP</strong>.
          </p>
          <div className="mt-ds-xl flex items-start gap-ds-md rounded-xl bg-warning p-ds-lg text-warning-foreground" data-oid="08cb40d4ec">
            <CalendarClock className="mt-0.5 size-5 shrink-0" data-oid="1bb6869e10" />
            <div data-oid="2a9a250f0e">
              <p className="type-label uppercase" data-oid="7e0c8f4ccb">Vigencia</p>
              <p className="type-body" data-oid="bdb4923feb">30 días desde la fecha del presupuesto.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8" data-oid="246852628b">
          <div className="flex h-5 overflow-hidden rounded-full" data-oid="ce1000e6a9">
            <div className="w-1/2 bg-primary" data-oid="1065b0ede4" />
            <div className="w-1/4 border-l-4 border-card bg-accent" data-oid="8287e9e7fd" />
            <div className="w-1/4 border-l-4 border-card bg-secondary" data-oid="8d1bbb6e3d" />
          </div>

          <ol className="mt-ds-lg grid gap-ds-md md:grid-cols-[2fr_1fr_1fr]" data-oid="7177d92466">
            <li className="rounded-xl border-t-4 border-primary bg-background p-ds-lg shadow-[0_1px_0_var(--border)]" data-oid="6314200a75">
              <p className="type-display text-[48px] text-primary" data-oid="0e6050be42">50%</p>
              <p className="mt-ds-sm type-heading text-[26px] tabular-nums text-secondary" data-oid="b880878c54">{formatCOP(value * 0.5)}</p>
              <p className="mt-ds-xs type-body text-[15px] text-muted-foreground" data-oid="637174005e">A la aceptación del presupuesto</p>
            </li>
            <li className="rounded-xl border-t-4 border-accent bg-background p-ds-lg shadow-[0_1px_0_var(--border)]" data-oid="c0668cb76d">
              <p className="type-display text-[48px] text-accent" data-oid="bc2d3855a2">25%</p>
              <p className="mt-ds-sm type-heading text-[22px] tabular-nums text-secondary" data-oid="a2e3d79438">{formatCOP(value * 0.25)}</p>
              <p className="mt-ds-xs type-body text-[15px] text-muted-foreground" data-oid="5560ca5086">Tras la presentación de la propuesta</p>
            </li>
            <li className="rounded-xl border-t-4 border-secondary bg-background p-ds-lg shadow-[0_1px_0_var(--border)]" data-oid="5769c24dc7">
              <p className="type-display text-[48px] text-secondary" data-oid="be4b49b53b">25%</p>
              <p className="mt-ds-sm type-heading text-[22px] tabular-nums text-secondary" data-oid="fe1d75a48c">{formatCOP(value * 0.25)}</p>
              <p className="mt-ds-xs type-body text-[15px] text-muted-foreground" data-oid="904c2749c3">Antes de la última entrega</p>
            </li>
          </ol>

          <p className="mt-ds-xl type-label uppercase text-muted-foreground" data-oid="41bc5d933d">Métodos aceptados</p>
          <ul className="mt-ds-sm flex flex-wrap gap-ds-sm" data-oid="388d1a1d59">
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm type-label text-secondary" data-oid="4055c87b6f">
              <Landmark className="size-4 text-primary" data-oid="673a8e3ef6" />
              Transferencia bancaria
            </li>
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm type-label text-secondary" data-oid="90cd9cd2a9">
              <Smartphone className="size-4 text-primary" data-oid="f97315d6eb" />
              Nequi / Daviplata
            </li>
            <li className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm type-label text-secondary" data-oid="218d0aa4fd">
              <Banknote className="size-4 text-primary" data-oid="535c26c7f7" />
              Efectivo
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
