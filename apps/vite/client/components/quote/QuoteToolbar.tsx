import { Printer } from "lucide-react"

export function QuoteToolbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur print:hidden" data-oid="f17bc4673c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-ds-md px-ds-xl py-ds-sm" data-oid="afba001bed">
        <div className="flex items-center gap-ds-sm" data-oid="62a0ac3b0b">
          <span className="type-heading text-[22px] font-extrabold text-secondary" data-oid="c594974a32">XEITO</span>
          <span className="h-4 w-px bg-border" data-oid="da1cf71904" />
          <span className="type-label uppercase text-muted-foreground" data-oid="2aeca9a201">Presupuesto XEITO-2026-01</span>
        </div>
        <button type="button" onClick={() => window.print()} className="ds-button ds-button-primary" data-oid="fe6aacb032">
          <Printer className="size-4" data-oid="73b8b9e411" />
          Imprimir / Guardar PDF
        </button>
      </div>
    </nav>
  )
}
