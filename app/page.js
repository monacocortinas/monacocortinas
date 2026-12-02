"use client"

import { useState } from "react"
import ReproductorMusica from "@/components/reproductor-musica"
import Image from "next/image"
import HeroPersiana from "@/components/hero-persiana"
import GlobosServicios from "@/components/globos-servicios"
import PasarelaProductos from "@/components/pasarela-productos"
import { PRODUCTOS } from "@/data/productos"
import { Button } from "@/components/ui/button"
import { Phone, X, Menu, MessageCircle } from "lucide-react"

const TELEFONO_WP = "5491144393030"
const TELEFONO_TEL = "+5491144393030"
const GOOGLE_ADS_ID = "AW-17509790251"

function crearUrlWhatsApp({
  mensaje = "Hola Mónaco Cortinas Metálicas, quiero consultar por cortinas metálicas.",
  rubro = "",
  trabajoTitulo = "",
  trabajoDescripcion = "",
} = {}) {
  const partes = [mensaje]

  if (trabajoTitulo) {
    partes.push(
      `Referencia: ${trabajoTitulo}${rubro ? ` (${rubro})` : ""}${
        trabajoDescripcion ? ` - ${trabajoDescripcion}` : ""
      }`
    )
  }

  return `https://wa.me/${TELEFONO_WP}?text=${encodeURIComponent(partes.join("\n"))}`
}

function dispararConversionYRedirigir({
  url,
  eventName,
  newTab = true,
}) {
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

const TRABAJOS_REALIZADOS = [
  {
    src: "/images/trabajo-1.jpg",
    tag: "Residencial",
    title: "Cortina con Rejilla de Seguridad",
    description: "Instalación en garaje residencial",
  },
  {
    src: "/images/trabajo-2.jpg",
    tag: "Residencial",
    title: "Cortina Residencial Premium",
    description: "Entrada principal con cerradura",
  },
  {
    src: "/images/trabajo-3.jpg",
    tag: "Industrial",
    title: "Cortina Industrial Gran Formato",
    description: "Nave industrial - Vista exterior",
  },
  {
    src: "/images/trabajo-4.jpg",
    tag: "Industrial",
    title: "Instalación Industrial",
    description: "Galpón de gran envergadura",
  },
  {
    src: "/images/trabajo-5.jpg",
    tag: "Residencial",
    title: "Cortina en Construcción",
    description: "Instalación residencial en obra",
  },
  {
    src: "/images/trabajo-6.jpg",
    tag: "Industrial",
    title: "Cortina Industrial Doble",
    description: "Sistema de gran tamaño",
  },
  {
    src: "/images/trabajo-7.jpg",
    tag: "Comercial",
    title: "Sistema Automatizado",
    description: "Con motor Mofic integrado",
  },
  {
    src: "/images/trabajo-8.jpg",
    tag: "Comercial",
    title: "Local Comercial Moderno",
    description: "Centro comercial premium",
  },
  {
    src: "/images/trabajo-9.jpg",
    tag: "Comercial",
    title: "Instalación Nocturna",
    description: "Servicio 24 horas disponible",
  },
  {
    src: "/images/trabajo-10.jpg",
    tag: "Comercial",
    title: "Centro Comercial",
    description: "Instalación en galería comercial",
  },
  {
    src: "/images/trabajo-11.jpg",
    tag: "Comercial",
    title: "Local Comercial con Puerta",
    description: "Cortina azul con puerta integrada",
  },
  {
    src: "/images/trabajo-12.jpg",
    tag: "Industrial",
    title: "Nave Industrial Interior",
    description: "Múltiples cortinas en construcción",
  },
  {
    src: "/images/trabajo-13.jpg",
    tag: "Residencial",
    title: "Cortina Residencial Galvanizada",
    description: "Acabado premium brillante",
  },
  {
    src: "/images/trabajo-14.jpg",
    tag: "Industrial",
    title: "Complejo Industrial",
    description: "Múltiples cortinas gran formato",
  },
  {
    src: "/images/trabajo-15.jpg",
    tag: "Residencial",
    title: "Garajes Residenciales Dobles",
    description: "Casa moderna con cortinas gemelas",
  },
  {
    src: "/images/trabajo-16.jpg",
    tag: "Comercial",
    title: "Cortinas Microperforadas",
    description: "Serie de locales con ventilación",
  },
]

export default function MonacoCortinasPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLlamar = () => {
    setIsMobileMenuOpen(false)
    dispararConversionYRedirigir({
      url: `tel:${TELEFONO_TEL}`,
      eventName: "phone_call",
      newTab: false,
    })
  }

  const handleWhatsApp = ({
    mensaje = "Hola Mónaco Cortinas Metálicas, quiero consultar por cortinas metálicas.",
    rubro = "",
    trabajoTitulo = "",
    trabajoDescripcion = "",
  } = {}) => {
    setIsMobileMenuOpen(false)
    const url = crearUrlWhatsApp({
      mensaje,
      rubro,
      trabajoTitulo,
      trabajoDescripcion,
    })
    dispararConversionYRedirigir({
      url,
      eventName: "whatsapp_click",
      newTab: true,
    })
  }

  return (
    <div id="top" className="min-h-screen bg-white text-gray-900">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <nav aria-label="Navegación principal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
          <div className="flex items-center justify-between h-12 lg:h-14 w-full">
            <div className="flex items-center justify-start flex-shrink-0">
              <a
                href="#top"
                aria-label="Inicio - Mónaco Cortinas Metálicas"
                className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                onClick={(e) => {
                  e.preventDefault()
                  setIsMobileMenuOpen(false)
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }}
              >
                <Image
                  src="/images/logo-monaco.webp"
                  alt="Mónaco Cortinas Metálicas"
                  className="h-7 lg:h-9 w-auto cursor-pointer"
                  width={120}
                  height={36}
                  priority
                  sizes="(max-width: 768px) 75px, 100px"
                />
              </a>
            </div>

            <div className="hidden lg:flex items-center justify-end space-x-3 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                className="h-8 border-blue-600 text-blue-600 hover:bg-blue-50 text-xs bg-transparent"
                onClick={handleLlamar}
              >
                <Phone className="w-3.5 h-3.5 mr-1.5" />
                Llamar
              </Button>
              <Button
                size="sm"
                className="h-8 bg-green-600 hover:bg-green-700 text-white text-xs"
                onClick={() =>
                  handleWhatsApp({
                    mensaje: "Hola Mónaco Cortinas Metálicas, quiero consultar por cortinas metálicas.",
                  })
                }
              >
                <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp
              </Button>
            </div>

            <div className="flex lg:hidden items-center space-x-1.5 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="h-8 w-8 p-0"
                aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-white w-full text-center">
              <div className="px-4 py-3 w-full flex flex-col items-center">
                <div className="flex flex-col items-center space-y-2 w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full max-w-xs h-8 border-blue-600 text-blue-600 hover:bg-blue-50 justify-center text-xs bg-transparent"
                    onClick={handleLlamar}
                  >
                    <Phone className="w-3.5 h-3.5 mr-1.5" />
                    Llamar
                  </Button>
                  <Button
                    size="sm"
                    className="w-full max-w-xs h-8 bg-green-600 hover:bg-green-700 text-white justify-center text-xs"
                    onClick={() =>
                      handleWhatsApp({
                        mensaje: "Hola Mónaco Cortinas Metálicas, quiero consultar por cortinas metálicas.",
                      })
                    }
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="pt-12 lg:pt-14">
        <div className="relative w-full h-[calc(100dvh-3rem)] lg:h-[calc(100dvh-3.5rem)] overflow-hidden">
          <HeroPersiana />
          <GlobosServicios />
        </div>

        <PasarelaProductos productos={PRODUCTOS} />

        <section
          id="galeria"
          aria-label="Trabajos realizados"
          className="relative w-full bg-slate-950 text-white border-t border-slate-800 py-10 sm:py-14 overflow-hidden"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 0%, rgba(0, 150, 219, 0.14), transparent 55%),
              repeating-linear-gradient(
                180deg,
                rgba(75, 80, 87, 0.14) 0px,
                rgba(100, 106, 115, 0.14) 5px,
                rgba(37, 40, 44, 0.22) 11px,
                rgba(15, 23, 42, 0.35) 16px
              )
            `,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-6 sm:mb-8 text-center">
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-tight drop-shadow">
                Trabajos realizados
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300/90 max-w-xl mx-auto">
                Instalaciones residenciales, comerciales e industriales ejecutadas a medida.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {TRABAJOS_REALIZADOS.map((item, index) => {
                const rubro =
                  item.tag ||
                  (item.title.toLowerCase().includes("industrial") ||
                  item.description.toLowerCase().includes("industrial") ||
                  item.description.toLowerCase().includes("galpón")
                    ? "Industrial"
                    : item.description.toLowerCase().includes("comercial") ||
                        item.description.toLowerCase().includes("locales") ||
                        item.description.toLowerCase().includes("motor")
                      ? "Comercial"
                      : "Residencial")

                const urlTrabajo = crearUrlWhatsApp({
                  mensaje: "Hola Mónaco Cortinas Metálicas, quiero consultar por un trabajo similar.",
                  rubro,
                  trabajoTitulo: item.title,
                  trabajoDescripcion: item.description,
                })

                return (
                  <a
                    key={index}
                    href={urlTrabajo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault()
                      handleWhatsApp({
                        mensaje: "Hola Mónaco Cortinas Metálicas, quiero consultar por un trabajo similar.",
                        rubro,
                        trabajoTitulo: item.title,
                        trabajoDescripcion: item.description,
                      })
                    }}
                    aria-label={`Consultar por ${item.title} (${rubro}) - ${item.description} en WhatsApp`}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Image
                      src={item.src || "/placeholder.svg?height=400&width=600"}
                      alt={`${item.title} - ${item.description}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent group-hover:from-slate-950/95 group-hover:via-slate-950/55 transition-colors duration-300" />

                    <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white border border-white/15">
                      {rubro}
                    </span>

                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-xs sm:text-sm leading-tight line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-300 leading-snug mt-0.5 line-clamp-1">
                          {item.description}
                        </p>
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
      </main>

      <ReproductorMusica />
    </div>
  )
}