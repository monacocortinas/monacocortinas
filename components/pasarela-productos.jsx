"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { MessageCircle, ChevronLeft, ChevronRight } from "lucide-react"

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
    if (typeof window === "undefined") return 304
    const anchoTarjeta = window.innerWidth < 640 ? 256 : 288
    const gap = 16
    return anchoTarjeta + gap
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

    // Leer el scrollLeft real actual para evitar desfasajes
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
    }, 1200)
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
    const velocidadAutoPorFrame = 1.4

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
          // Mantiene la referencia exacta sincronizada con la posición detenida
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
      className="relative pt-4 pb-10 sm:pt-6 sm:pb-12 bg-white border-t border-b border-gray-200"
    >
      <style jsx>{`
        .carrusel-sin-barra {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .carrusel-sin-barra::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5 sm:mb-6 text-center">
          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Productos destacados
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Fabricación a medida, motores y accesorios con consulta directa por WhatsApp.
          </p>
        </div>

        <div className="relative flex items-center">
          {productos.length > 1 && (
            <button
              type="button"
              onClick={() => moverCarrusel("izq")}
              aria-label="Productos anteriores"
              className="z-20 mr-1.5 sm:mr-2 flex h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-900/90 hover:bg-[#0096DB] text-white border border-slate-700/80 hover:border-sky-300/40 shadow-md transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div
            ref={trackRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="carrusel-sin-barra flex flex-1 gap-4 overflow-x-auto overflow-y-hidden"
          >
            {listaLoop.map((producto, idx) => {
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
                <a
                  key={`${producto?.id ?? "item"}-${idx}`}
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
                  onFocus={handleMouseEnter}
                  onBlur={handleMouseLeave}
                  onTouchStart={handleMouseEnter}
                  aria-label={`Consultar por ${nombre} en WhatsApp`}
                  className="group relative flex-shrink-0 w-64 sm:w-72 h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                >
                  <Image
                    src={imagen}
                    alt={nombre}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 256px, 288px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent group-hover:from-black/90 group-hover:via-black/55 transition-colors duration-300" />

                  {badge && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-slate-900/75 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white border border-white/15">
                      {badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <span className="block font-semibold text-sm leading-tight line-clamp-1">
                        {nombre}
                      </span>
                      <span className="block text-xs text-gray-200 leading-snug mt-1 line-clamp-1 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-14 sm:group-hover:opacity-100 transition-all duration-300 sm:overflow-hidden sm:line-clamp-2">
                        {descripcion}
                      </span>
                    </div>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-600 group-hover:bg-green-500 flex-shrink-0 shadow-md transition-colors">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>

          {productos.length > 1 && (
            <button
              type="button"
              onClick={() => moverCarrusel("der")}
              aria-label="Siguientes productos"
              className="z-20 ml-1.5 sm:ml-2 flex h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-900/90 hover:bg-[#0096DB] text-white border border-slate-700/80 hover:border-sky-300/40 shadow-md transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}