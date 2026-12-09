"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { MessageCircle, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"

const TELEFONO_WP = "5491144393030"
const GOOGLE_ADS_ID = "AW-17509790251"

function dispararConversionYRedirigir({ url, eventName, newTab = true }) {
  if (!url || typeof window === "undefined") return

  const navegar = () => {
    if (newTab && /^https?:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer")
    } else {
      window.location.href = url
    }
  }

  let ejecutado = false
  const continuar = () => {
    if (!ejecutado) {
      ejecutado = true
      navegar()
    }
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        send_to: GOOGLE_ADS_ID,
        event_callback: continuar,
      })
      setTimeout(continuar, 500)
    } else {
      continuar()
    }
  } catch {
    navegar()
  }
}

export default function PasarelaProductos({ productos = [] }) {
  const trackRef = useRef(null)
  const animacionRef = useRef(null)
  const posicionExactaRef = useRef(0)
  const inicializadoRef = useRef(false)
  const deltaPendienteRef = useRef(0)
  const pausadoHoverRef = useRef(false)
  const pausadoFlechaRef = useRef(false)
  const timerFlechaRef = useRef(null)

  const [tarjetasExpandidas, setTarjetasExpandidas] = useState({})

  const alternarDescripcion = (claveTarjeta) => {
    const el = trackRef.current
    if (el) {
      posicionExactaRef.current = el.scrollLeft
    }

    setTarjetasExpandidas((prev) => {
      const seraExpandida = !prev[claveTarjeta]

      if (seraExpandida) {
        activarPausaFlecha()
      } else {
        if (timerFlechaRef.current !== null) {
          window.clearTimeout(timerFlechaRef.current)
          timerFlechaRef.current = null
        }
        pausadoFlechaRef.current = false
      }

      return {
        ...prev,
        [claveTarjeta]: seraExpandida,
      }
    })
  }

  const esMotor = (producto) => {
    const texto =
      `${producto?.name || ""} ${producto?.nombre || ""} ${producto?.category || ""} ${producto?.categoria || ""}`.toLowerCase()
    return texto.includes("motor")
  }

  const obtenerBadge = (producto) => {
    if (producto?.badge) return producto.badge
    if (esMotor(producto)) return null
    return "A medida"
  }

  const obtenerLinkWp = (producto) => {
    const nombre = producto?.name || producto?.nombre || "este producto"
    const detalle = esMotor(producto) ? "" : " (fabricación a medida)"
    const texto = `Hola! Quiero consultar por "${nombre}"${detalle}. ¿Me pasan precio y disponibilidad?`
    return `https://wa.me/${TELEFONO_WP}?text=${encodeURIComponent(texto)}`
  }

  const listaLoop =
    productos.length > 1 ? [...productos, ...productos, ...productos] : productos

  const obtenerAnchoPaso = () => {
    const el = trackRef.current
    const gap = 16
    if (el) {
      const primeraTarjeta = el.querySelector("[data-tarjeta-producto]")
      if (primeraTarjeta) {
        return primeraTarjeta.getBoundingClientRect().width + gap
      }
    }
    if (typeof window === "undefined") return 304
    return (window.innerWidth < 640 ? 260 : 288) + gap
  }

  const mantenerEnVentanaCentral = (el) => {
    if (!el || productos.length <= 1) return
    const tercio = el.scrollWidth / 3
    if (tercio <= 0) return

    if (!inicializadoRef.current) {
      posicionExactaRef.current = tercio
      el.scrollLeft = tercio
      inicializadoRef.current = true
      return
    }

    let actual = el.scrollLeft

    if (actual >= tercio * 2) {
      actual -= tercio
      el.scrollLeft = actual
    } else if (actual < tercio * 0.5) {
      actual += tercio
      el.scrollLeft = actual
    }

    posicionExactaRef.current = actual
  }

  const activarPausaFlecha = () => {
    pausadoFlechaRef.current = true
    if (timerFlechaRef.current !== null) {
      window.clearTimeout(timerFlechaRef.current)
    }
    timerFlechaRef.current = window.setTimeout(() => {
      pausadoFlechaRef.current = false
      timerFlechaRef.current = null
    }, 1800)
  }

  const moverCarrusel = (direccion) => {
    const el = trackRef.current
    if (!el || productos.length <= 1) return

    mantenerEnVentanaCentral(el)
    activarPausaFlecha()

    const paso = obtenerAnchoPaso()
    deltaPendienteRef.current += direccion === "izq" ? -paso : paso
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el || productos.length <= 1) return

    inicializadoRef.current = false
    deltaPendienteRef.current = 0
    const velocidadAutoPorFrame = 1.2

    const tick = () => {
      if (!el) return

      if (!inicializadoRef.current && el.scrollWidth > 0) {
        mantenerEnVentanaCentral(el)
      }

      if (Math.abs(deltaPendienteRef.current) > 0.2) {
        const pasoSuave = deltaPendienteRef.current * 0.18
        const ajuste =
          Math.abs(pasoSuave) < 1.2
            ? Math.sign(deltaPendienteRef.current) *
              Math.min(Math.abs(deltaPendienteRef.current), 1.5)
            : pasoSuave

        posicionExactaRef.current = el.scrollLeft + ajuste
        deltaPendienteRef.current -= ajuste
        el.scrollLeft = posicionExactaRef.current
        mantenerEnVentanaCentral(el)
      } else {
        deltaPendienteRef.current = 0

        if (!pausadoHoverRef.current && !pausadoFlechaRef.current) {
          posicionExactaRef.current = el.scrollLeft + velocidadAutoPorFrame
          el.scrollLeft = posicionExactaRef.current
          mantenerEnVentanaCentral(el)
        } else {
          posicionExactaRef.current = el.scrollLeft
        }
      }

      animacionRef.current = window.requestAnimationFrame(tick)
    }

    animacionRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (animacionRef.current !== null) {
        window.cancelAnimationFrame(animacionRef.current)
      }
      if (timerFlechaRef.current !== null) {
        window.clearTimeout(timerFlechaRef.current)
      }
    }
  }, [productos.length])

  const handleMouseEnter = () => {
    const el = trackRef.current
    if (el) {
      posicionExactaRef.current = el.scrollLeft
    }
    pausadoHoverRef.current = true
  }

  const handleMouseLeave = () => {
    const el = trackRef.current
    if (el) {
      posicionExactaRef.current = el.scrollLeft
    }
    pausadoHoverRef.current = false
  }

  return (
    <section
      id="productos-destacados"
      aria-label="Productos destacados"
      className="relative pt-5 pb-9 sm:pt-6 sm:pb-12 bg-white border-t border-b border-gray-200"
    >
      <style jsx>{`
        .carrusel-sin-barra {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .carrusel-sin-barra::-webkit-scrollbar {
          display: none;
        }
        .descripcion-sin-barra {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .descripcion-sin-barra::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="mb-4 sm:mb-6 text-center px-2">
          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Productos destacados
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Fabricación a medida, motores y accesorios con consulta directa por WhatsApp.
          </p>
        </div>

        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative flex items-center"
        >
          {productos.length > 1 && (
            <button
              type="button"
              onClick={() => moverCarrusel("izq")}
              aria-label="Productos anteriores"
              className="absolute left-1.5 sm:left-3 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-900/90 hover:bg-[#0096DB] text-white border border-slate-700/80 hover:border-sky-300/40 shadow-lg transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}

          <div
            ref={trackRef}
            className="carrusel-sin-barra flex w-full gap-4 overflow-x-auto overflow-y-hidden px-6 sm:px-2"
          >
            {listaLoop.map((producto, idx) => {
              const claveTarjeta = `${producto?.id ?? "item"}-${idx}`
              const estaExpandida = Boolean(tarjetasExpandidas[claveTarjeta])
              const nombre = producto?.name || producto?.nombre || `Producto ${idx + 1}`
              const badge = obtenerBadge(producto)
              const descripcion =
                producto?.description ||
                producto?.descripcion ||
                (esMotor(producto)
                  ? "Potencia, confiabilidad y consulta directa por WhatsApp."
                  : "Fabricación a medida, calidad garantizada y consulta directa por WhatsApp.")
              const imagen = producto?.image || producto?.imagen || "/placeholder.svg"
              const wpLink = obtenerLinkWp(producto)

              return (
                <div
                  key={claveTarjeta}
                  data-tarjeta-producto
                  className="group relative flex-shrink-0 w-[calc(100vw-4.5rem)] max-w-[272px] sm:w-72 h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <a
                    href={wpLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault()
                      dispararConversionYRedirigir({
                        url: wpLink,
                        eventName: "whatsapp_click",
                        newTab: true,
                      })
                    }}
                    aria-label={`Consultar por ${nombre} en WhatsApp`}
                    className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                  />

                  <Image
                    src={imagen}
                    alt={nombre}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 272px, 288px"
                  />

                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      estaExpandida
                        ? "bg-gradient-to-t from-black/95 via-black/80 to-black/25"
                        : "bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                    }`}
                  />

                  {badge && (
                    <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center rounded-full bg-slate-900/85 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white border border-white/15">
                      {badge}
                    </span>
                  )}

                  <div className="pointer-events-none absolute inset-x-4 bottom-4 top-11 z-20 flex flex-col justify-end text-white">
                    {estaExpandida && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="pointer-events-auto descripcion-sin-barra mb-2.5 max-h-24 sm:max-h-28 overflow-y-auto pr-0.5"
                      >
                        <p className="text-[11px] sm:text-xs text-white leading-relaxed whitespace-normal break-words drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                          {descripcion}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2.5">
                      <span className="min-w-0 flex-1 font-semibold text-xs sm:text-sm leading-snug line-clamp-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                        {nombre}
                      </span>

                      <div className="pointer-events-auto flex items-center gap-1.5 flex-shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            alternarDescripcion(claveTarjeta)
                          }}
                          aria-expanded={estaExpandida}
                          aria-label={
                            estaExpandida
                              ? `Ocultar descripción de ${nombre}`
                              : `Ver descripción de ${nombre}`
                          }
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-white/25 shadow-md transition-colors cursor-pointer"
                        >
                          <ChevronUp
                            className={`w-4 h-4 transition-transform duration-300 ${
                              estaExpandida ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>

                        <a
                          href={wpLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            dispararConversionYRedirigir({
                              url: wpLink,
                              eventName: "whatsapp_click",
                              newTab: true,
                            })
                          }}
                          aria-label={`Consultar por ${nombre} por WhatsApp`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-600 hover:bg-green-500 shadow-md transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-white" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {productos.length > 1 && (
            <button
              type="button"
              onClick={() => moverCarrusel("der")}
              aria-label="Siguientes productos"
              className="absolute right-1.5 sm:right-3 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-900/90 hover:bg-[#0096DB] text-white border border-slate-700/80 hover:border-sky-300/40 shadow-lg transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}