import { useState } from "react"
import { ClausesSection } from "../components/quote/ClausesSection"
import { DeliverablesSection } from "../components/quote/DeliverablesSection"
import { PaymentSection } from "../components/quote/PaymentSection"
import { ParallaxBackdrop } from "../components/quote/ParallaxBackdrop"
import { QuoteHeader } from "../components/quote/QuoteHeader"
import { QuoteToolbar } from "../components/quote/QuoteToolbar"
import { Reveal } from "../components/quote/Reveal"
import { TotalsPanel } from "../components/quote/TotalsPanel"
import { type Deliverable, deliverableTotal, initialDeliverables } from "../lib/quote"

export default function Index() {
  const [items, setItems] = useState<Deliverable[]>(initialDeliverables)
  const [estimatedTime, setEstimatedTime] = useState("4 semanas")
  const [ivaOn, setIvaOn] = useState(true)
  const [retOn, setRetOn] = useState(true)

  const total = items.reduce((sum, d) => sum + deliverableTotal(d), 0)
  const iva = ivaOn ? total * 0.19 : 0
  const factura = total + iva
  const retencion = retOn ? total * 0.04 : 0
  const pagar = factura - retencion

  return (
    <main className="min-h-screen bg-muted print:bg-background print:[print-color-adjust:exact]" data-oid="84bcc96c5c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <ParallaxBackdrop />
      <QuoteToolbar />
      <div className="relative z-10 mx-auto max-w-[1360px] space-y-ds-2xl px-ds-xl py-ds-2xl print:space-y-ds-lg print:p-0" data-oid="fd810209d4">
        <QuoteHeader />
        <div className="grid items-start gap-ds-xl lg:grid-cols-12" data-oid="47f2c82c87">
          <div className="lg:col-span-8" data-oid="70befd1376">
            <DeliverablesSection
              items={items}
              setItems={setItems}
              estimatedTime={estimatedTime}
              setEstimatedTime={setEstimatedTime}
            />
          </div>
          <div className="lg:sticky lg:top-24 lg:col-span-4" data-oid="11b68b602a">
            <TotalsPanel
              total={total}
              iva={iva}
              factura={factura}
              retencion={retencion}
              pagar={pagar}
              ivaOn={ivaOn}
              setIvaOn={setIvaOn}
              retOn={retOn}
              setRetOn={setRetOn}
              estimatedTime={estimatedTime}
            />
          </div>
        </div>
        <Reveal>
          <PaymentSection pagar={pagar} />
        </Reveal>
        <Reveal>
          <ClausesSection />
        </Reveal>
      </div>
    </main>
  )
}
