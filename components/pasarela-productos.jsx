"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { MessageCircle } from "lucide-react"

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
  const [pausado, setPausado] = useState(false)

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

  const listaLoop = productos.length > 1 ? [...productos, ...productos] : productos

  useEffect(() => {
    const el = trackRef.current
    if (!el || productos.length <= 1) return

    let animacionId
    const velocidadPxPorFrame = 1.6

    const avanzar = () => {
      if (!pausado && el) {
        el.scrollLeft += velocidadPxPorFrame
        const mitadAncho = el.scrollWidth / 2
        if (mitadAncho > 0 && el.scrollLeft >= mitadAncho) {
          el.scrollLeft -= mitadAncho
        }
      }
      animacionId = window.requestAnimationFrame(avanzar)
    }

    animacionId = window.requestAnimationFrame(avanzar)

    return () => {
      if (animacionId) {
        window.cancelAnimationFrame(animacionId)
      }
    }
  }, [pausado, productos.length])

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

        <div
          ref={trackRef}
          className="carrusel-sin-barra flex gap-4 overflow-x-auto overflow-y-hidden"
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
                onMouseEnter={() => setPausado(true)}
                onMouseLeave={() => setPausado(false)}
                onFocus={() => setPausado(true)}
                onBlur={() => setPausado(false)}
                onTouchStart={() => setPausado(true)}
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
      </div>
    </section>
  )
}