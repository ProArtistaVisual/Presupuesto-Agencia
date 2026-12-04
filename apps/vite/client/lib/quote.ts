import { useEffect, useRef, useState } from "react"

export type Deliverable = {
  id: string
  title: string
  subtitle: string
  price: number
  details: string[]
  extraRounds: number
  extraRoundPrice: number
}

const numberFormat = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 })

export function formatNumber(n: number) {
  return numberFormat.format(Math.round(n))
}

export function formatCOP(n: number) {
  return `$${formatNumber(n)}`
}

export function parseCOP(value: string) {
  const digits = value.replace(/\D/g, "")
  return digits ? Number(digits) : 0
}

export function deliverableTotal(d: Deliverable) {
  return d.price + d.extraRounds * d.extraRoundPrice
}

let idCounter = 0
export function newId() {
  idCounter += 1
  return `d-${Date.now()}-${idCounter}`
}

export function emptyDeliverable(): Deliverable {
  return { id: newId(), title: "", subtitle: "", price: 0, details: [], extraRounds: 0, extraRoundPrice: 0 }
}

export const initialDeliverables: Deliverable[] = [
  {
    id: "identidad",
    title: "Identidad de marca",
    subtitle: "Paquete Xeito Esencial",
    price: 2690000,
    details: [
      "Fase 1: logotipo, isotipo e imagotipo",
      "Fase 2: manual de marca básico",
      "Fase 3: papelería institucional (tarjeta, membrete, sobre)",
      "Entrega en AI, PDF, PNG y JPG",
      "Incluye 1 ronda de ajustes",
    ],
    extraRounds: 0,
    extraRoundPrice: 350000,
  },
  { id: "extra-1", title: "", subtitle: "", price: 0, details: [], extraRounds: 0, extraRoundPrice: 0 },
  { id: "extra-2", title: "", subtitle: "", price: 0, details: [], extraRounds: 0, extraRoundPrice: 0 },
]

export function useAnimatedNumber(target: number, duration = 650) {
  const [value, setValue] = useState(target)
  const fromRef = useRef(target)

  useEffect(() => {
    const from = fromRef.current
    if (from === target) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const v = from + (target - from) * eased
      fromRef.current = v
      setValue(v)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])

  return value
}
