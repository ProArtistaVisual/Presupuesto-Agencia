import { useRef } from "react"
import { motion } from "framer-motion"
import { useParallax } from "../../lib/parallax"

const clauses = [
  { name: "Primera", text: "Si una vez iniciado el proyecto el Cliente decidiera rescindir el contrato y no seguir trabajando con Xeito, no se le reembolsará el porcentaje adelantado." },
  { name: "Segunda", text: "Si Xeito dejara de prestar los servicios por cualquier motivo, recibirá el pago por los servicios prestados hasta esa fecha y el Cliente tendrá derecho a percibir un 10% de descuento." },
  { name: "Tercera", text: "Xeito se compromete a la creación, desarrollo y gestión del proyecto en el plazo acordado, siempre y cuando cuente con todo el material e información necesarios por parte del Cliente. En caso de haber tenido toda la información a tiempo y no cumplir con la fecha de entrega, el Cliente podrá reclamar un descuento del 10% sobre el precio acordado." },
  { name: "Cuarta", text: "El Cliente adquiere la responsabilidad de revisar el diseño, los textos y datos antes de empezar cualquier proceso de impresión, reproducción y/o publicación, y libera a Xeito de cualquier responsabilidad por los errores que se pudieran producir, siempre que no los hubiese comunicado con anterioridad y Xeito no los hubiese tenido en cuenta por error." },
  { name: "Quinta", text: "Las propuestas presentadas por Xeito y no aceptadas por el Cliente implican la renuncia a cualquier derecho sobre ellas, quedando a disposición de Xeito, como autor de las mismas, el uso que libremente desee o crea más conveniente." },
  { name: "Sexta", text: "Xeito podrá mostrar, siempre que lo crea conveniente, los trabajos realizados en su sitio web (proartistavisual.github.io/AgenciaXeito) así como en otras plataformas como Instagram o Behance." },
  { name: "Séptima", text: "Este acuerdo no incluye trabajos adicionales derivados de cambios de orientación en el desarrollo del proyecto por parte del Cliente; de darse el caso, Xeito informará al Cliente y podrá modificar el presupuesto añadiendo los incrementos correspondientes, manteniendo los mismos criterios de valoración utilizados en el primer presupuesto." },
  { name: "Octava", text: "Traducciones de textos, fotografías y/o cualquier servicio derivado del proyecto y al margen de este contrato serán facilitados por el Cliente o presupuestados aparte." },
  { name: "Novena", text: "Los derechos de explotación de la solución aportada pertenecen a Xeito hasta que el Cliente no haya efectuado el 100% del pago." },
]

export function ClausesSection() {
  const ref = useRef<HTMLElement>(null)
  const sigRef = useRef<HTMLDivElement>(null)
  const blockY = useParallax(ref, 80)
  const circleY = useParallax(ref, -50)
  const sigY = useParallax(sigRef, 30)

  return (
    <section ref={ref} className="relative isolate overflow-hidden rounded-xl bg-card p-ds-xl md:p-ds-2xl print:break-before-page print:p-0" data-oid="cf6bd1497b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: blockY }} aria-hidden="true" data-oid="260d575d88" data-oid-style-dynamic="y">
        <div className="absolute -left-20 top-[18%] h-[420px] w-[520px] -rotate-6 rounded-xl bg-primary/5" data-oid="ebf9eabfd2" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: circleY }} aria-hidden="true" data-oid="683771448e" data-oid-style-dynamic="y">
        <div className="absolute -right-32 top-[40%] size-[420px] rounded-full bg-accent/10" data-oid="99d73c77b8" />
      </motion.div>
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="4226fa9408">
        <div data-oid="28fe9eaf7b">
          <p className="type-label uppercase text-primary" data-oid="c4f6ff9cd0">Sección 03</p>
          <h2 className="mt-ds-xs type-heading text-[40px] font-extrabold text-secondary" data-oid="88ab35f67c">Cláusulas</h2>
        </div>
        <p className="max-w-md type-body text-muted-foreground" data-oid="884309547e">
          La aceptación de este presupuesto lleva implícito el cumplimiento de las siguientes cláusulas.
        </p>
      </div>

      <ol className="mt-ds-xl grid gap-ds-md md:grid-cols-2 xl:grid-cols-3 print:grid-cols-3 print:gap-ds-sm" data-oid="193e9e81c5">
        {clauses.map((c, index) => (
          <li key={c.name} className="relative overflow-hidden rounded-xl bg-background p-ds-lg print:break-inside-avoid print:p-ds-sm" data-oid="d0f41a7346" data-oid-shared="true" data-oid-instance-targetable="true">
            <span className="pointer-events-none absolute -right-2 -top-4 type-display text-[88px] text-muted" data-oid="4b2411dbc4" data-oid-shared="true" data-oid-instance-targetable="true">{index + 1}</span>
            <p className="relative type-label uppercase text-primary" data-oid="dcbc491388" data-oid-shared="true" data-oid-instance-targetable="true">{c.name}</p>
            <p className="relative mt-ds-sm type-body text-[14px] leading-relaxed text-muted-foreground print:text-[10px]" data-oid="6fb6a5617e" data-oid-shared="true" data-oid-instance-targetable="true">{c.text}</p>
          </li>
        ))}
      </ol>

      <div ref={sigRef} className="relative isolate mt-ds-2xl grid gap-ds-2xl md:grid-cols-2 print:mt-ds-xl print:grid-cols-2" data-oid="77f9294107">
        <motion.div className="pointer-events-none absolute -inset-ds-lg -z-10 print:hidden" style={{ y: sigY }} aria-hidden="true" data-oid="ebed0dc514" data-oid-style-dynamic="y">
          <div className="absolute inset-y-0 left-1/2 right-0 rounded-xl bg-secondary/5" data-oid="bbe2a5d927" />
        </motion.div>
        <div data-oid="5d769f5d5a">
          <div className="h-20 border-b-2 border-secondary" data-oid="c84543ce09" />
          <p className="mt-ds-sm type-label uppercase text-secondary" data-oid="fbac3d4df1">Firma del Cliente</p>
          <p className="mt-ds-md type-body text-muted-foreground" data-oid="91bdbca6e9">Fecha: ____/____/2026</p>
        </div>
        <div data-oid="893ac7d550">
          <div className="h-20 border-b-2 border-primary" data-oid="e4289bc580" />
          <p className="mt-ds-sm type-label uppercase text-primary" data-oid="c91cb90409">Firma Xeito</p>
          <p className="mt-ds-md type-body text-muted-foreground" data-oid="02e53b8ace">Fecha: ____/____/2026</p>
        </div>
      </div>

      <p className="mt-ds-2xl border-t border-border pt-ds-lg text-center type-caption text-muted-foreground" data-oid="c31675af30">
        XEITO · Diseño con Maña · Villavicencio, Meta, Colombia · Presupuesto XEITO-2026-01
      </p>
    </section>
  )
}
