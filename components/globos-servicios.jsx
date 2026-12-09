"use client"

import { Factory, Wrench, ShieldCheck, Cpu, MessageSquare, Clock } from "lucide-react"

const SERVICIOS = [
  {
    titulo: "Fabricación",
    icono: Factory,
  },
  {
    titulo: "Reparación",
    icono: Wrench,
  },
  {
    titulo: "Instalación",
    icono: ShieldCheck,
  },
  {
    titulo: "Automatización",
    icono: Cpu,
  },
  {
    titulo: "Asesoramiento",
    icono: MessageSquare,
  },
  {
    titulo: "Urgencias 24/7",
    icono: Clock,
  },
]

export default function GlobosServicios({
  fila,
  lado,
  revelado = true,
  onSelectServicio,
}) {
  let items = SERVICIOS

  if (fila === "arriba") {
    items = SERVICIOS.slice(0, 3)
  } else if (fila === "abajo") {
    items = SERVICIOS.slice(3, 6)
  } else if (lado === "izquierda") {
    items = SERVICIOS.slice(0, 3)
  } else if (lado === "derecha") {
    items = SERVICIOS.slice(3, 6)
  }

  const esFilaMovil = fila === "arriba" || fila === "abajo"

  return (
    <div
      className={
        esFilaMovil
          ? "grid grid-cols-3 gap-2 w-full max-w-md mx-auto"
          : "flex flex-col gap-3.5 w-full"
      }
    >
      {items.map((servicio, idx) => {
        const Icono = servicio.icono

        return (
          <button
            key={`${servicio.titulo}-${idx}`}
            type="button"
            onClick={() => onSelectServicio?.(servicio.titulo)}
            style={{
              transitionDelay: revelado ? `${idx * 60}ms` : "0ms",
            }}
            className={`group flex flex-col items-center justify-center rounded-2xl bg-slate-900/90 hover:bg-slate-800/95 border border-slate-700/80 hover:border-sky-400/70 text-white shadow-md hover:shadow-sky-500/15 transition-all duration-300 cursor-pointer ${
              esFilaMovil
                ? "px-1.5 py-2 min-h-[64px]"
                : "px-4 py-3.5 min-h-[82px]"
            } ${
              revelado
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2"
            }`}
          >
            <div
              className={`flex items-center justify-center rounded-full bg-sky-500/15 text-sky-400 group-hover:bg-sky-500/25 group-hover:text-sky-300 transition-colors ${
                esFilaMovil ? "w-7 h-7 mb-1" : "w-9 h-9 mb-1.5"
              }`}
            >
              <Icono className={esFilaMovil ? "w-3.5 h-3.5" : "w-4 h-4"} />
            </div>

            <span
              className={`font-semibold tracking-tight text-slate-100 group-hover:text-white leading-tight text-center ${
                esFilaMovil ? "text-[10px] line-clamp-1" : "text-xs"
              }`}
            >
              {servicio.titulo}
            </span>
          </button>
        )
      })}
    </div>
  )
}