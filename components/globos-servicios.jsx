"use client"

import { Factory, Wrench, Shield, Cpu, MessageSquare, Clock } from "lucide-react"

const SERVICIOS_IZQUIERDA = [
  { label: "Fabricación", icon: Factory },
  { label: "Reparación", icon: Wrench },
  { label: "Instalación", icon: Shield },
]

const SERVICIOS_DERECHA = [
  { label: "Automatización", icon: Cpu },
  { label: "Asesoramiento", icon: MessageSquare },
  { label: "Urgencias 24/7", icon: Clock },
]

const FILAS_MOVIL = {
  arriba: [SERVICIOS_IZQUIERDA[0], SERVICIOS_DERECHA[0]],
  medio: [SERVICIOS_IZQUIERDA[1], SERVICIOS_DERECHA[1]],
  abajo: [SERVICIOS_IZQUIERDA[2], SERVICIOS_DERECHA[2]],
}

const DELAY_FILA = {
  arriba: "delay-0",
  medio: "delay-200",
  abajo: "delay-500",
}

function TarjetaGlobo({ label, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center justify-center gap-1.5 lg:gap-2 rounded-2xl lg:rounded-3xl bg-slate-900/75 hover:bg-slate-900/95 border border-slate-800/80 lg:border-slate-700/60 hover:border-[#0096DB]/60 px-2 py-2 sm:px-3 sm:py-3 lg:px-5 lg:py-4 text-center shadow-md lg:shadow-lg transition-all cursor-pointer w-full"
    >
      <span className="flex h-7 w-7 sm:h-9 sm:w-9 lg:h-11 lg:w-11 items-center justify-center rounded-full bg-[#0096DB]/15 border border-[#0096DB]/30 text-[#0096DB] group-hover:bg-[#0096DB]/25 transition-all flex-shrink-0">
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
      </span>
      <span className="text-[10px] sm:text-xs lg:text-sm font-semibold text-slate-100 group-hover:text-white leading-tight break-words">
        {label}
      </span>
    </button>
  )
}

export default function GlobosServicios({
  lado = "todos",
  fila,
  revelado = true,
  onSelectServicio,
}) {
  if (fila && FILAS_MOVIL[fila]) {
    const delayClase = DELAY_FILA[fila] || "delay-0"
    const estadoFila = revelado
      ? `opacity-100 translate-y-0 ${delayClase}`
      : "opacity-0 -translate-y-3 pointer-events-none delay-0"

    return (
      <div className={`w-full transition-all duration-500 ease-out ${estadoFila}`}>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-md mx-auto px-1">
          {FILAS_MOVIL[fila].map((item) => (
            <TarjetaGlobo
              key={item.label}
              {...item}
              onClick={() => onSelectServicio?.(item.label)}
            />
          ))}
        </div>
      </div>
    )
  }

  const lista = lado === "derecha" ? SERVICIOS_DERECHA : SERVICIOS_IZQUIERDA

  return (
    <div className="flex flex-col gap-3 lg:gap-4 w-full">
      {lista.map((item, idx) => {
        const delayDesktop =
          idx === 0 ? "delay-0" : idx === 1 ? "delay-200" : "delay-500"
        const estadoItem = revelado
          ? `opacity-100 translate-y-0 ${delayDesktop}`
          : "opacity-0 -translate-y-3 pointer-events-none delay-0"

        return (
          <div
            key={item.label}
            className={`transition-all duration-500 ease-out ${estadoItem}`}
          >
            <TarjetaGlobo
              {...item}
              onClick={() => onSelectServicio?.(item.label)}
            />
          </div>
        )
      })}
    </div>
  )
}