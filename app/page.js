"use client"

import { useState, useEffect } from "react"
import ReproductorMusica from "@/components/reproductor-musica"
import GlobosServicios from "@/components/globos-servicios"
import PasarelaProductos from "@/components/pasarela-productos"
import ComparadorAntesDespues from "@/components/comparador-antes-despues"
import { PRODUCTOS } from "@/data/productos"
import { Button } from "@/components/ui/button"
import { Phone, X, Menu, MessageCircle, ShieldCheck } from "lucide-react"

const TELEFONO_WP = "5491144393030"
const TELEFONO_TEL = "+5491144393030"
const GOOGLE_ADS_ID = "AW-17509790251"
const MENSAJE_NAV_WP =
  "Vengo de la Web de Mónaco, me interesaría comprarles y pedir presupuesto."

const LOGO_MONACO_WEBP = "/logo-monaco.webp"

const DEV_LINKEDIN_URL = "https://www.linkedin.com/in/anabela-parareda-653523229/"
const DEV_WHATSAPP_URL =
  "https://wa.me/5491173673380?text=" +
  encodeURIComponent(
    "Hola Anabela, vi la web de Mónaco y me gustaría consultar por un desarrollo web."
  )

function crearUrlWhatsApp(mensaje = MENSAJE_NAV_WP) {
  return `https://wa.me/${TELEFONO_WP}?text=${encodeURIComponent(mensaje)}`
}

function crearMensajeTrabajoWp(item) {
  const titulo = item?.title || "este trabajo"
  const rubro = item?.tag ? ` (${item.tag})` : ""
  return `Hola Mónaco, vengo de la web y quisiera consultar por el trabajo "${titulo}"${rubro} para pedir presupuesto.`
}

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

function IsotipoMonacoM({ className = "w-20 h-20 sm:w-32 sm:h-32 md:w-36 md:h-36" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Logo M Mónaco Cortinas Metálicas"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 52C12 29.9086 29.9086 12 52 12H188V148C188 170.091 170.091 188 148 188H12V52Z"
        fill="#0096DB"
      />
      <path
        d="M32 64C32 46.3269 46.3269 32 64 32H168V136C168 153.673 153.673 168 136 168H32V64Z"
        fill="#2B2E33"
      />
      <path
        d="M58 142V60L100 98L142 60V142H124V96L100 118L76 96V142H58Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

const TRABAJOS_REALIZADOS = [
  {
    beforeSrc: "/images/antes1.jfif",
    afterSrc: "/images/despuess1.jfif",
    tag: "Comercial",
    title: "Cerramiento Integral de Frente Comercial",
    description: "Múltiples cortinas metálicas galvanizadas",
    detalle:
      "Se equipó todo el frente con cortinas metálicas galvanizadas a medida sobre vanos abiertos y sectores vidriados, brindando seguridad y cierre uniforme en toda la fachada.",
  },
  {
    beforeSrc: "/images/antes2.jpg",
    afterSrc: "/images/dps2.jpg",
    tag: "Comercial",
    title: "Cortina Galvanizada en Autoservicio",
    description: "Cierre de frente comercial a medida",
    detalle:
      "Fabricación e instalación de cortina metálica galvanizada sobre el vano principal del local, aportando cierre seguro y prolijo para la mercadería.",
  },
  {
    beforeSrc: "/images/antes3.jpeg",
    afterSrc: "/images/dps3.jpeg",
    tag: "Residencial",
    title: "Cortina Galvanizada en Cochera Residencial",
    description: "Reemplazo de reja por cortina ciega",
    detalle:
      "Se desmontó el portón de rejas existente y se colocó una cortina metálica galvanizada a medida con guías laterales, aportando mayor privacidad y seguridad en el acceso vehicular.",
  },
  {
    beforeSrc: "/images/antes4.jpg",
    afterSrc: "/images/despues4.jpg",
    tag: "Industrial",
    title: "Cortina Industrial en Depósito de Materiales",
    description: "Cerramiento de gran luz en galpón",
    detalle:
      "Fabricación e instalación de cortina metálica galvanizada de gran formato sobre el acceso principal del depósito de materiales, brindando cierre seguro y resguardo de la mercadería.",
  },
  {
    beforeSrc: "/images/antess5.jpg",
    afterSrc: "/images/despues5.jpg",
    tag: "Residencial",
    title: "Renovación de Cortinas Dobles en Frente",
    description: "Dos cortinas metálicas galvanizadas a medida",
    detalle:
      "Se reemplazaron las cortinas anteriores por dos paños galvanizados nuevos colocados a medida en cada vano, mejorando la terminación, el desplazamiento y la seguridad del frente.",
  },
  {
    beforeSrc: "/images/antess6.jpg",
    afterSrc: "/images/despuess6.jpg",
    tag: "Comercial",
    title: "Cortina y Puerta de Escape Renovadas",
    description: "Reacondicionamiento integral de acceso peatonal",
    detalle:
      "Se renovó el paño galvanizado y se reemplazó la puerta de escape oxidada por un conjunto reforzado con terminación en negro mate, bisagras resistentes y cerradura de seguridad.",
  },
  {
    beforeSrc: "/images/antes7.jfif",
    afterSrc: "/images/despues7.jpeg",
    tag: "Comercial",
    title: "Cortina Americana en Frente Comercial",
    description: "Protección de vidriera y acceso en tono verde",
    detalle:
      "Se instaló una cortina metálica de malla/reja a medida con terminación en verde a tono con el frente, brindando seguridad sobre la puerta y los paños vidriados y conservando la visibilidad del local.",
  },
  {
    beforeSrc: "/images/antes8.jpg",
    afterSrc: "/images/despues8.jpg",
    tag: "Residencial",
    title: "Cortina Galvanizada Automatizada en Acceso a Patio",
    description: "Cerramiento a medida con motor y terminación Mónaco",
    detalle:
      "Se cerró el vano abierto entre el interior y el patio mediante una cortina metálica galvanizada a medida con motor de accionamiento, brindando cierre seguro y cómodo.",
  },
]

export default function MonacoCortinasPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [globosRevelados, setGlobosRevelados] = useState(false)
  const [anioActual, setAnioActual] = useState(2026)
  const [errorLogoHeader, setErrorLogoHeader] = useState(false)

  useEffect(() => {
    setAnioActual(new Date().getFullYear())
    const timer = setTimeout(() => {
      setGlobosRevelados(true)
    }, 350)
    return () => clearTimeout(timer)
  }, [])

  const handleLlamar = () => {
    setIsMobileMenuOpen(false)
    dispararConversionYRedirigir({
      url: `tel:${TELEFONO_TEL}`,
      eventName: "phone_call",
      newTab: false,
    })
  }

  const handleWhatsApp = (mensaje = MENSAJE_NAV_WP) => {
    setIsMobileMenuOpen(false)
    dispararConversionYRedirigir({
      url: crearUrlWhatsApp(mensaje),
      eventName: "whatsapp_click",
      newTab: true,
    })
  }

  return (
    <div id="top" className="min-h-screen w-full overflow-x-hidden bg-white text-gray-900">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <nav
          aria-label="Navegación principal"
          className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between h-12 lg:h-14 w-full">
            <div className="flex items-center justify-start flex-shrink-0 min-w-0">
              <a
                href="#top"
                aria-label="Inicio - Monaco Fca. de Cortinas Metalicas"
                className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                onClick={(e) => {
                  e.preventDefault()
                  setIsMobileMenuOpen(false)
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
              >
                {errorLogoHeader ? (
                  <span className="inline-flex items-center gap-2">
                    <IsotipoMonacoM className="h-7 w-7 lg:h-9 lg:w-9 flex-shrink-0" />
                    <span className="text-xs lg:text-sm font-extrabold tracking-wide text-slate-900 uppercase">
                      Mónaco
                    </span>
                  </span>
                ) : (
                  <img
                    src={LOGO_MONACO_WEBP}
                    alt="Monaco Fca. de Cortinas Metalicas"
                    onError={() => setErrorLogoHeader(true)}
                    className="h-8 sm:h-9 lg:h-10 w-auto max-w-[190px] sm:max-w-[230px] object-contain flex-shrink-0"
                  />
                )}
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
                onClick={() => handleWhatsApp(MENSAJE_NAV_WP)}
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
              <div className="px-4 py-3 w-full flex flex-col items-center space-y-2">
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
                  onClick={() => handleWhatsApp(MENSAJE_NAV_WP)}
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                  WhatsApp
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="pt-12 lg:pt-14">
        <div
          onMouseEnter={() => setGlobosRevelados(true)}
          onTouchStart={() => setGlobosRevelados(true)}
          className="relative w-full min-h-[calc(100dvh-3rem)] sm:min-h-[520px] lg:min-h-[calc(100vh-3.5rem)] lg:max-h-[760px] flex flex-col justify-between items-center gap-4 sm:gap-4 lg:grid lg:grid-cols-12 lg:items-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 px-3 pt-4 pb-5 sm:pb-10 lg:max-w-none lg:px-8 lg:py-10 overflow-x-clip"
        >
          <style>{`
            @keyframes giroLogo3DFijo {
              0% {
                opacity: 0;
                transform: perspective(1200px) rotateY(-45deg) scale(0.9);
              }
              16% {
                opacity: 1;
                transform: perspective(1200px) rotateY(0deg) scale(1);
              }
              85% {
                opacity: 1;
                transform: perspective(1200px) rotateY(360deg) scale(1);
              }
              100% {
                opacity: 1;
                transform: perspective(1200px) rotateY(360deg) scale(1);
              }
            }

            @keyframes entradaTextoFijo {
              0% {
                opacity: 0;
                transform: translateY(8px);
              }
              18%, 100% {
                opacity: 1;
                transform: translateY(0px);
              }
            }

            .logo-3d-solo {
              animation: giroLogo3DFijo 3.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
              transform-style: preserve-3d;
            }

            .texto-fijo-marca {
              animation: entradaTextoFijo 3.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
          `}</style>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-sky-500/20 blur-3xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />

          <div className="relative z-10 w-full flex justify-center lg:hidden">
            <GlobosServicios
              fila="arriba"
              revelado={globosRevelados}
              onSelectServicio={(servicio) =>
                handleWhatsApp(
                  `Hola Mónaco, vengo de la web y quisiera consultar por *${servicio}* para pedir presupuesto.`
                )
              }
            />
          </div>

          <div className="hidden lg:flex lg:col-span-3 relative z-10 items-center justify-center h-full">
            <div className="w-full max-w-[240px] xl:max-w-[260px] mx-auto flex justify-center">
              <GlobosServicios
                lado="izquierda"
                revelado={globosRevelados}
                onSelectServicio={(servicio) =>
                  handleWhatsApp(
                    `Hola Mónaco, vengo de la web y quisiera consultar por *${servicio}* para pedir presupuesto.`
                  )
                }
              />
            </div>
          </div>

          <div className="pointer-events-none relative z-20 lg:col-span-6 my-auto py-1 sm:py-2 lg:py-0 flex flex-col items-center justify-center text-center mx-auto px-2 sm:px-6">
            <div className="logo-3d-solo flex items-center justify-center mx-auto drop-shadow-[0_18px_35px_rgba(14,165,233,0.3)]">
              <IsotipoMonacoM className="w-20 h-20 sm:w-32 sm:h-32 lg:w-32 lg:h-32 xl:w-36 xl:h-36 flex-shrink-0" />
            </div>

            <div className="texto-fijo-marca mt-3 sm:mt-4 flex flex-col items-center text-center">
              <p className="text-lg sm:text-3xl lg:text-[2.15rem] xl:text-4xl font-extrabold tracking-tight text-white uppercase leading-tight">
                Cortinas Metálicas <span className="text-sky-400">Mónaco</span>
              </p>
              <span className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs xl:text-sm tracking-widest uppercase text-slate-300/85">
                Fabricación · Instalación · Automatización
              </span>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-3 relative z-10 items-center justify-center h-full">
            <div className="w-full max-w-[240px] xl:max-w-[260px] mx-auto flex justify-center">
              <GlobosServicios
                lado="derecha"
                revelado={globosRevelados}
                onSelectServicio={(servicio) =>
                  handleWhatsApp(
                    `Hola Mónaco, vengo de la web y quisiera consultar por *${servicio}* para pedir presupuesto.`
                  )
                }
              />
            </div>
          </div>

          <div className="relative z-10 w-full flex justify-center lg:hidden">
            <GlobosServicios
              fila="abajo"
              revelado={globosRevelados}
              onSelectServicio={(servicio) =>
                handleWhatsApp(
                  `Hola Mónaco, vengo de la web y quisiera consultar por *${servicio}* para pedir presupuesto.`
                )
              }
            />
          </div>
        </div>

        <PasarelaProductos productos={PRODUCTOS} />

        <section
          id="galeria"
          aria-label="Trabajos realizados"
          className="relative w-full bg-slate-950 text-white border-t border-slate-800 py-8 sm:py-16 overflow-x-clip"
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
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-5 sm:mb-10 text-center">
              <h2 className="text-lg sm:text-3xl font-extrabold tracking-tight text-white leading-tight drop-shadow">
                Trabajos realizados
              </h2>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-300/90 max-w-2xl mx-auto">
                Mové la barra central en cada obra para comparar el antes y el después de nuestras instalaciones residenciales, comerciales e industriales.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
              {TRABAJOS_REALIZADOS.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col rounded-2xl bg-slate-900/75 border border-slate-800/90 overflow-hidden shadow-lg"
                >
                  <ComparadorAntesDespues
                    imagenAntes={item.beforeSrc}
                    imagenDespues={item.afterSrc}
                    rubro={item.tag}
                    titulo={item.title}
                    descripcion={item.description}
                    detalleTrabajo={item.detalle}
                  />

                  <div className="px-3.5 py-2.5 sm:px-5 sm:py-3 bg-slate-900/95 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <span className="text-[11px] sm:text-xs text-slate-300 truncate">
                      ¿Querés algo similar en tu frente o cochera?
                    </span>
                    <button
                      type="button"
                      onClick={() => handleWhatsApp(crearMensajeTrabajoWp(item))}
                      className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 text-[11px] sm:text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Consultar por WhatsApp
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer
        className="relative w-full bg-slate-950 text-slate-300 border-t border-slate-800/90 overflow-x-clip pb-16 sm:pb-6"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(0, 150, 219, 0.16), transparent 60%),
            repeating-linear-gradient(
              180deg,
              rgba(75, 80, 87, 0.11) 0px,
              rgba(100, 106, 115, 0.11) 5px,
              rgba(37, 40, 44, 0.18) 11px,
              rgba(15, 23, 42, 0.32) 16px
            )
          `,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#0096DB]/80 to-transparent"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-6 items-center text-center md:text-left">
            <div className="md:col-span-6 flex flex-col items-center md:items-start">
              <div className="flex items-center gap-3">
                <IsotipoMonacoM className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0" />
                <div>
                  <p className="text-base sm:text-lg font-extrabold tracking-wide text-white uppercase leading-tight">
                    Fca. <span className="text-[#0096DB]">Mónaco</span>
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-sky-300/80 font-semibold">
                    Cortinas Metálicas
                  </p>
                </div>
              </div>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                Fabricación a medida, reparación, colocación y automatización de cortinas metálicas residenciales, comerciales e industriales.
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col items-center md:items-end">
              <span className="text-xs font-bold uppercase tracking-wider text-white mb-2.5 sm:mb-3">
                Presupuestos y atención
              </span>
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={handleLlamar}
                  className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900/95 hover:bg-slate-800 text-sky-300 hover:text-white border border-slate-700/80 hover:border-[#0096DB]/70 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Llamar ahora
                </button>
                <button
                  type="button"
                  onClick={() => handleWhatsApp(MENSAJE_NAV_WP)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl bg-[#0096DB] hover:bg-[#0082be] text-white border border-sky-300/30 px-4 py-2 text-xs font-semibold shadow-[0_10px_22px_-8px_rgba(0,150,219,0.55)] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Consultar por WhatsApp
                </button>
              </div>
              <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0096DB]" />
                <span>Atención directa de fábrica</span>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-slate-400 text-center sm:text-left">
            <p>© {anioActual} Fca. Mónaco. Todos los derechos reservados.</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-2 gap-y-1 text-slate-400">
              <span>
                Desarrollo web:{" "}
                <span className="text-slate-200 font-semibold">
                  Anabela Parareda
                </span>
              </span>
              <span className="text-slate-600" aria-hidden="true">
                |
              </span>
              <a
                href={DEV_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-300 transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-slate-600" aria-hidden="true">
                |
              </span>
              <a
                href={DEV_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-300 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ReproductorMusica />
    </div>
  )
}