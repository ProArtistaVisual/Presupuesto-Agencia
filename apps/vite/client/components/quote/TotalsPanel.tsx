import { formatCOP, useAnimatedNumber } from "../../lib/quote"

type Props = {
  total: number
  iva: number
  factura: number
  retencion: number
  pagar: number
  ivaOn: boolean
  setIvaOn: (v: boolean) => void
  retOn: boolean
  setRetOn: (v: boolean) => void
  estimatedTime: string
}

export function TotalsPanel(p: Props) {
  const total = useAnimatedNumber(p.total)
  const iva = useAnimatedNumber(p.iva)
  const factura = useAnimatedNumber(p.factura)
  const retencion = useAnimatedNumber(p.retencion)
  const pagar = useAnimatedNumber(p.pagar)

  return (
    <aside className="relative overflow-hidden rounded-xl bg-secondary p-ds-xl text-secondary-foreground print:break-inside-avoid" data-oid="d09ff9a497" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -bottom-24 -right-24 size-[260px] rounded-full bg-primary/60" data-oid="977d162231" />
      <div className="relative" data-oid="5401cf66e7">
        <p className="type-label uppercase text-accent" data-oid="fa59eae1cf">Resumen de cálculos</p>

        <dl className="mt-ds-lg space-y-ds-sm" data-oid="7bc65fcacb">
          <div className="flex items-baseline justify-between gap-ds-md" data-oid="18c4dac24b">
            <dt className="type-body text-secondary-foreground/70" data-oid="dbe6993b79">Total presupuesto</dt>
            <dd className="type-heading text-[20px] tabular-nums" data-oid="61db2c8b7c">{formatCOP(total)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-ds-md data-[off=true]:opacity-40" data-off={!p.ivaOn} data-oid="22f79b144b">
            <dt className="type-body text-secondary-foreground/70" data-oid="1e402fa75a">IVA (19%)</dt>
            <dd className="type-heading text-[20px] tabular-nums" data-oid="21e34a693d" data-oid-text-editable="false" data-oid-text-source="text|expression:356f02a7f3d9">+ {formatCOP(iva)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-ds-md border-t border-secondary-foreground/15 pt-ds-sm" data-oid="ce6eeb9ee4">
            <dt className="type-body text-secondary-foreground/70" data-oid="b54782b706">Total factura</dt>
            <dd className="type-heading text-[20px] tabular-nums" data-oid="8b6e6f54e4">{formatCOP(factura)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-ds-md data-[off=true]:opacity-40" data-off={!p.retOn} data-oid="aea3e270e8">
            <dt className="type-body text-secondary-foreground/70" data-oid="b63103afb7">Retención en la fuente (4%)</dt>
            <dd className="type-heading text-[20px] tabular-nums" data-oid="92354239aa" data-oid-text-editable="false" data-oid-text-source="text|expression:d387808f4137">− {formatCOP(retencion)}</dd>
          </div>
        </dl>

        <div className="mt-ds-xl rounded-xl bg-accent p-ds-lg text-accent-foreground" data-oid="7e3efa4a0a">
          <p className="type-label uppercase" data-oid="af9e594812">Total a pagar</p>
          <p className="mt-ds-xs type-display text-[56px] tabular-nums xl:text-[64px]" data-oid="6399f956a9">{formatCOP(pagar)}</p>
          <p className="mt-ds-xs type-caption" data-oid="be5335d519" data-oid-text-editable="false" data-oid-text-source="text|expression:bb814c1f8591">Pesos colombianos (COP){p.estimatedTime ? ` · ${p.estimatedTime}` : ""}</p>
        </div>

        <div className="mt-ds-lg grid gap-ds-sm print:hidden" data-oid="cb52deb385">
          <button
            type="button"
            aria-pressed={p.ivaOn}
            onClick={() => p.setIvaOn(!p.ivaOn)}
            className="group flex items-center justify-between rounded-lg border border-secondary-foreground/15 px-ds-md py-ds-sm type-label text-secondary-foreground hover:border-accent" data-oid="ba8c977003"
          >
            Aplicar IVA (19%)
            <span className="flex h-6 w-11 items-center rounded-full bg-secondary-foreground/20 p-0.5 transition-colors group-aria-pressed:bg-accent" data-oid="011cded29e">
              <span className="size-5 rounded-full bg-background transition-transform group-aria-pressed:translate-x-5" data-oid="6651d64f96" />
            </span>
          </button>
          <button
            type="button"
            aria-pressed={p.retOn}
            onClick={() => p.setRetOn(!p.retOn)}
            className="group flex items-center justify-between rounded-lg border border-secondary-foreground/15 px-ds-md py-ds-sm type-label text-secondary-foreground hover:border-accent" data-oid="df3530927d"
          >
            Aplicar retención (4%)
            <span className="flex h-6 w-11 items-center rounded-full bg-secondary-foreground/20 p-0.5 transition-colors group-aria-pressed:bg-accent" data-oid="fca70f0ff2">
              <span className="size-5 rounded-full bg-background transition-transform group-aria-pressed:translate-x-5" data-oid="263b4bd11b" />
            </span>
          </button>
        </div>
      </div>
    </aside>
  )
}
