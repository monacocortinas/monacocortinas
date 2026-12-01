"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

// Logo de la M sobre la cortina
const RUTA_LOGO_CORTINA = "/favicon-16x16-Photoroom.png"

// Fondo de todo el hero (lo que queda visible cuando sube la cortina)
const RUTA_FONDO_HERO = "/images/trabajo-14.jpg"

export default function HeroPersiana({ triggerReplay = 0, children }) {
  const [subida, setSubida] = useState(false)
  const rafRef = useRef(null)
  const timerRef = useRef(null)

  const limpiar = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  const dispararSubida = (delayMs = 150) => {
    limpiar()
    setSubida(false)

    timerRef.current = window.setTimeout(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setSubida(true)
        })
      })
    }, delayMs)
  }

  useEffect(() => {
    dispararSubida(150)
    return () => limpiar()
  }, [triggerReplay])

  return (
    <section
      aria-label="Portada principal"
      className="relative w-full h-full overflow-hidden bg-slate-950 select-none"
    >
      {/* Fondo de todo el hero */}
      <Image
        src={RUTA_FONDO_HERO}
        alt="Cortinas metálicas Mónaco"
        fill
        priority
        className="object-cover object-center w-full h-full opacity-75"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/25" />

      {/* Contenido central protegido para que los globos laterales no lo pisen */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-40 sm:px-60 md:px-68 lg:px-76">
        <div className="w-full max-w-md lg:max-w-xl flex items-center justify-center text-center">
          {children ? (
            children
          ) : (
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-md">
                Cortinas Metálicas Mónaco
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-xl font-medium text-blue-100/95 leading-snug drop-shadow">
                Fabricación, instalación y reparación 24/7 a medida en chapa galvanizada.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Cortina metálica: arranca cerrada (0%) y sube automáticamente en 4000ms */}
      <div
        aria-hidden="true"
        onClick={() => dispararSubida(60)}
        style={{
          transform: subida ? "translateY(-105%)" : "translateY(0%)",
          transition: subida
            ? "transform 4000ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
          willChange: "transform",
          backgroundImage: `
            repeating-linear-gradient(
              180deg,
              #4b5057 0px,
              #646a73 5px,
              #33373c 11px,
              #25282c 14px,
              #4b5057 16px
            )
          `,
        }}
        className="absolute inset-0 z-20 w-full h-full flex flex-col justify-end shadow-[0_24px_48px_rgba(0,0,0,0.85)] cursor-pointer"
      >
        {/* Logo de la M sin recuadro exterior sobre la cortina */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Image
            src={RUTA_LOGO_CORTINA}
            alt=""
            width={160}
            height={160}
            className="w-28 sm:w-36 lg:w-44 h-auto object-contain opacity-85 blur-[0.6px] drop-shadow-lg"
          />
        </div>

        <div className="w-full h-5 sm:h-6 bg-gradient-to-b from-[#4b5057] via-[#33373c] to-slate-900 border-t border-[#0096DB]/40 shadow-inner" />
      </div>
    </section>
  )
}