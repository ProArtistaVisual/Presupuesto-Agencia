import { type Dispatch, type SetStateAction, useRef } from "react"
import { motion } from "framer-motion"
import { useParallax } from "../../lib/parallax"
import { Check, Clock, Minus, Plus, Trash2, X } from "lucide-react"
import { type Deliverable, deliverableTotal, emptyDeliverable, formatCOP, formatNumber, parseCOP } from "../../lib/quote"

type Props = {
  items: Deliverable[]
  setItems: Dispatch<SetStateAction<Deliverable[]>>
  estimatedTime: string
  setEstimatedTime: (v: string) => void
}

export function DeliverablesSection({ items, setItems, estimatedTime, setEstimatedTime }: Props) {
  const update = (id: string, patch: Partial<Deliverable>) =>
    setItems((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)))
  const remove = (id: string) => setItems((prev) => prev.filter((d) => d.id !== id))
  const ref = useRef<HTMLElement>(null)
  const blockY = useParallax(ref, 60)
  const circleY = useParallax(ref, -40)

  return (
    <section ref={ref} className="relative isolate overflow-hidden rounded-xl bg-card p-ds-xl md:p-ds-2xl print:p-0" data-oid="7be1931f03" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: blockY }} aria-hidden="true" data-oid="15614d0217" data-oid-style-dynamic="y">
        <div className="absolute -right-24 top-ds-2xl h-[320px] w-[460px] rotate-6 rounded-xl bg-primary/5" data-oid="94e4a9a415" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0 -z-10 print:hidden" style={{ y: circleY }} aria-hidden="true" data-oid="51af40f333" data-oid-style-dynamic="y">
        <div className="absolute -bottom-24 -left-24 size-[340px] rounded-full bg-accent/15" data-oid="6c01ce8c62" />
      </motion.div>
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="d7751b0510">
        <div data-oid="c5b3e8eb7e">
          <p className="type-label uppercase text-primary" data-oid="c53cfb0b42">Sección 01</p>
          <h2 className="mt-ds-xs type-heading text-[40px] font-extrabold text-secondary" data-oid="c487996603">Detalles del proyecto y valores</h2>
        </div>
        <div className="ds-field w-56" data-oid="06993355dc">
          <label htmlFor="estimated-time" className="flex items-center gap-ds-xs type-label uppercase text-muted-foreground" data-oid="c14a828d77">
            <Clock className="size-3.5" data-oid="01a53ab940" />
            Tiempo estimado total
          </label>
          <input
            id="estimated-time"
            className="ds-input"
            value={estimatedTime}
            onChange={(e) => setEstimatedTime(e.target.value)}
            placeholder="Ej. 4 semanas" data-oid="ff197a8eeb"
          />
        </div>
      </div>

      <ol className="mt-ds-xl space-y-ds-md" data-oid="c877f06214">
        {items.map((d, index) => (
          <li
            key={d.id}
            className="grid grid-cols-[56px_1fr] gap-ds-lg rounded-xl border border-border bg-background p-ds-lg transition-colors hover:border-accent md:grid-cols-[64px_1fr_240px] print:break-inside-avoid" data-oid="73ec06fba9" data-oid-shared="true" data-oid-instance-targetable="true"
          >
            <span className="type-display text-[44px] text-accent" data-oid="9c7feb5a56" data-oid-shared="true" data-oid-instance-targetable="true">{String(index + 1).padStart(2, "0")}</span>

            <div className="min-w-0" data-oid="8c3082da5d" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:input|element:input|expression:efe2eac58f6e|element:div|expression:ecc9471ab34d">
              <input
                aria-label="Nombre del entregable"
                value={d.title}
                onChange={(e) => update(d.id, { title: e.target.value })}
                placeholder="Entregable extra"
                className="w-full bg-transparent type-heading text-[24px] text-secondary outline-none placeholder:text-muted-foreground/50" data-oid="c45fb12a52" data-oid-shared="true" data-oid-instance-targetable="true"
              />
              <input
                aria-label="Paquete o descripción"
                value={d.subtitle}
                onChange={(e) => update(d.id, { subtitle: e.target.value })}
                placeholder="Paquete o descripción breve"
                className="mt-ds-xs w-full bg-transparent type-label uppercase text-primary outline-none placeholder:text-muted-foreground/50" data-oid="e4d5fdb4af" data-oid-shared="true" data-oid-instance-targetable="true"
              />

              {d.details.length > 0 && (
                <ul className="mt-ds-md grid gap-ds-xs" data-oid="a9535d3d4e" data-oid-shared="true">
                  {d.details.map((detail, i) => (
                    <li key={i} className="group flex items-center gap-ds-sm" data-oid="444db1c0f2" data-oid-shared="true">
                      <Check className="size-4 shrink-0 text-primary" data-oid="a1485f6d9f" data-oid-shared="true" />
                      <input
                        aria-label={`Detalle ${i + 1}`}
                        value={detail}
                        onChange={(e) =>
                          update(d.id, { details: d.details.map((x, j) => (j === i ? e.target.value : x)) })
                        }
                        className="w-full bg-transparent type-body text-[15px] text-muted-foreground outline-none focus:text-foreground" data-oid="2e4222d763" data-oid-shared="true"
                      />
                      <button
                        type="button"
                        aria-label="Quitar detalle"
                        onClick={() => update(d.id, { details: d.details.filter((_, j) => j !== i) })}
                        className="opacity-0 transition-opacity group-hover:opacity-100 print:hidden" data-oid="0b824cde13" data-oid-shared="true"
                      >
                        <X className="size-4 text-muted-foreground hover:text-destructive" data-oid="704ded3cdd" data-oid-shared="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-ds-md flex flex-wrap items-center gap-ds-md print:hidden" data-oid="3f753f62c7" data-oid-shared="true" data-oid-instance-targetable="true">
                <button
                  type="button"
                  onClick={() => update(d.id, { details: [...d.details, ""] })}
                  className="flex items-center gap-ds-xs type-label text-primary hover:text-secondary" data-oid="338e51b6c5" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  <Plus className="size-3.5" data-oid="f5c7bcb6d9" data-oid-shared="true" data-oid-instance-targetable="true" />
                  Añadir detalle
                </button>
              </div>

              {d.extraRoundPrice > 0 && (
                <div className="mt-ds-md flex flex-wrap items-center justify-between gap-ds-md rounded-lg bg-warning px-ds-md py-ds-sm text-warning-foreground" data-oid="7dddb667e8" data-oid-shared="true">
                  <p className="type-body text-[14px]" data-oid="9a140b7243" data-oid-shared="true">
                    Ronda de ajustes adicional: <strong data-oid="a57ef68d9b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:b81ae66c545d|text">{formatCOP(d.extraRoundPrice)} COP</strong>
                  </p>
                  <div className="flex items-center gap-ds-sm" data-oid="c83bc44dca" data-oid-shared="true">
                    <button
                      type="button"
                      aria-label="Quitar ronda"
                      onClick={() => update(d.id, { extraRounds: Math.max(0, d.extraRounds - 1) })}
                      className="grid size-7 place-items-center rounded-full bg-background/70 hover:bg-background print:hidden" data-oid="f64e31aebd" data-oid-shared="true"
                    >
                      <Minus className="size-3.5" data-oid="fe5c36ab3b" data-oid-shared="true" />
                    </button>
                    <output className="min-w-6 text-center type-label" data-oid="c4ce092291" data-oid-shared="true">{d.extraRounds}</output>
                    <button
                      type="button"
                      aria-label="Añadir ronda"
                      onClick={() => update(d.id, { extraRounds: d.extraRounds + 1 })}
                      className="grid size-7 place-items-center rounded-full bg-background/70 hover:bg-background print:hidden" data-oid="209adf6cb7" data-oid-shared="true"
                    >
                      <Plus className="size-3.5" data-oid="2e43107dd4" data-oid-shared="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="col-span-2 flex flex-col items-end gap-ds-sm md:col-span-1" data-oid="f06c3b1f48" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:label|element:div|expression:2787b584b9c6|element:button">
              <label htmlFor={`price-${d.id}`} className="type-label uppercase text-muted-foreground" data-oid="fd0bd0603a" data-oid-shared="true" data-oid-instance-targetable="true">Valor COP</label>
              <div className="flex w-full items-baseline justify-end gap-ds-xs border-b-2 border-border focus-within:border-primary" data-oid="743e978691" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="type-heading text-[22px] text-muted-foreground" data-oid="aa3de2512b" data-oid-shared="true" data-oid-instance-targetable="true">$</span>
                <input
                  id={`price-${d.id}`}
                  inputMode="numeric"
                  value={d.price ? formatNumber(d.price) : ""}
                  onChange={(e) => update(d.id, { price: parseCOP(e.target.value) })}
                  placeholder="0"
                  className="w-full bg-transparent py-ds-xs text-right type-heading text-[28px] text-secondary outline-none placeholder:text-muted-foreground/40" data-oid="09c605ef6e" data-oid-shared="true" data-oid-instance-targetable="true"
                />
              </div>
              {d.extraRounds > 0 && (
                <p className="type-caption text-muted-foreground" data-oid="f7f590a2c0" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="text|expression:2f5ef0421015">Subtotal con ajustes: {formatCOP(deliverableTotal(d))}</p>
              )}
              <button
                type="button"
                onClick={() => remove(d.id)}
                className="mt-auto flex items-center gap-ds-xs type-caption text-muted-foreground hover:text-destructive print:hidden" data-oid="a699cb134c" data-oid-shared="true" data-oid-instance-targetable="true"
              >
                <Trash2 className="size-3.5" data-oid="79832fab5e" data-oid-shared="true" data-oid-instance-targetable="true" />
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => setItems((prev) => [...prev, emptyDeliverable()])}
        className="ds-button ds-button-secondary mt-ds-lg print:hidden" data-oid="a4596e3be4"
      >
        <Plus className="size-4" data-oid="368a05f16f" />
        Añadir entregable
      </button>
    </section>
  )
}
