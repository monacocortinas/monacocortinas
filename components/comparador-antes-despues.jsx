"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { MoveHorizontal, ChevronDown, ChevronUp } from "lucide-react"

export default function ComparadorAntesDespues({
  imagenAntes,
  imagenDespues,
  rubro,
  titulo,
  descripcion,
  detalleTrabajo,
}) {
  const [posicion, setPosicion] = useState(50)
  const [verDetalle, setVerDetalle] = useState(false)
  const contenedorRef = useRef(null)

  const actualizarPosicion = (clientX) => {
    if (!contenedorRef.current) return
    const rect = contenedorRef.current.getBoundingClientRect()
    if (!rect.width) return
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const porcentaje = Math.round((x / rect.width) * 100)
    setPosicion(porcentaje)
  }

  const handlePointerMove = (e) => {
    if (e.pointerType === "mouse" && e.buttons !== 1) return
    actualizarPosicion(e.clientX)
  }

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    actualizarPosicion(e.clientX)
  }

  const fallbackImg = "/images/logo-monaco.webp"
  const srcDespues =
    imagenDespues && imagenDespues.trim() !== "" ? imagenDespues : fallbackImg
  const srcAntes =
    imagenAntes && imagenAntes.trim() !== "" ? imagenAntes : srcDespues
  const esSimuladoAntes = !imagenAntes || imagenAntes.trim() === ""

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-slate-900/95 border border-slate-800 hover:border-[#0096DB]/60 shadow-lg transition-colors duration-300">
      <div
        ref={contenedorRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        role="slider"
        tabIndex={0}
        aria-label={`Comparador antes y después de ${titulo}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={posicion}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosicion((p) => Math.max(0, p - 5))
          if (e.key === "ArrowRight") setPosicion((p) => Math.min(100, p + 5))
        }}
        className="relative aspect-[4/3] sm:aspect-[16/10] w-full select-none touch-none overflow-hidden bg-slate-950 cursor-ew-resize"
      >
        <Image
          src={srcDespues}
          alt={`Después: ${titulo}`}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
          className="object-cover pointer-events-none"
        />

        <div
          style={{ clipPath: `inset(0 ${100 - posicion}% 0 0)` }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src={srcAntes}
            alt={`Antes: ${titulo}`}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
            className={
              esSimuladoAntes
                ? "object-cover pointer-events-none grayscale contrast-75 brightness-75"
                : "object-cover pointer-events-none"
            }
          />
          <div className="absolute inset-0 bg-slate-950/20" />
        </div>

        <span className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 inline-flex items-center rounded-full bg-slate-950/85 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-200 border border-white/15">
          Antes
        </span>

        <span className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 inline-flex items-center rounded-full bg-[#0096DB]/90 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white border border-sky-300/30 shadow">
          Después
        </span>

        <div
          style={{ left: `${posicion}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center"
        >
          <div className="h-full w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.85)]" />
          <div className="absolute flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-slate-950/95 text-sky-400 border-2 border-[#0096DB] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-sky-300 border border-sky-400/25">
                {rubro}
              </span>
              <span className="text-[11px] text-slate-400">
                Deslizá para comparar
              </span>
            </div>

            <h3 className="text-sm sm:text-lg font-bold text-white leading-snug">
              {titulo}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setVerDetalle((prev) => !prev)}
            aria-expanded={verDetalle}
            className="w-full sm:w-auto min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800/90 hover:bg-[#0096DB]/20 text-sky-300 hover:text-white border border-slate-700 hover:border-[#0096DB]/70 px-3 py-1.5 text-xs font-semibold transition-colors duration-200 flex-shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0096DB]"
          >
            <span>{verDetalle ? "Ocultar" : "Ver qué se hizo"}</span>
            {verDetalle ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {verDetalle && (
          <div className="mt-3 pt-3 border-t border-slate-800/90 text-xs sm:text-sm space-y-1.5">
            <p className="font-semibold text-sky-300">{descripcion}</p>
            <p className="text-slate-300 leading-relaxed">{detalleTrabajo}</p>
          </div>
        )}
      </div>
    </article>
  )
}
