"use client"

import { Factory, Wrench, Shield, Cpu, MessageSquare, Clock } from "lucide-react"

const SERVICIOS_SUPERIORES = [
  { label: "Fabricación", icon: Factory },
  { label: "Reparación", icon: Wrench },
  { label: "Instalación", icon: Shield },
]

const SERVICIOS_INFERIORES = [
  { label: "Automatización", icon: Cpu },
  { label: "Asesoramiento", icon: MessageSquare },
  { label: "Urgencias 24/7", icon: Clock },
]

export default function GlobosServicios({
  grupo = "todos",
  revelado = true,
  onSelectServicio,
}) {
  const items =
    grupo === "superior"
      ? SERVICIOS_SUPERIORES
      : grupo === "inferior"
      ? SERVICIOS_INFERIORES
      : [...SERVICIOS_SUPERIORES, ...SERVICIOS_INFERIORES]

  return (
    <div
      className={`w-full transition-all duration-500 ${
        revelado ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-4xl mx-auto">
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => onSelectServicio?.(label)}
            className="group flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl bg-slate-900/75 hover:bg-slate-900/95 border border-slate-800/90 hover:border-[#0096DB]/60 px-2 py-2.5 sm:px-4 sm:py-3.5 text-center shadow-[0_10px_25px_-10px_rgba(0,0,0,0.8)] hover:shadow-[0_12px_28px_-8px_rgba(0,150,219,0.35)] transition-all cursor-pointer"
          >
            <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#0096DB]/15 border border-[#0096DB]/30 text-[#0096DB] group-hover:bg-[#0096DB]/25 group-hover:scale-105 transition-all">
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span className="text-[11px] sm:text-sm font-semibold text-slate-100 group-hover:text-white leading-tight">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}