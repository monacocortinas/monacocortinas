"use client"

import { Factory, Wrench, Shield, Clock, Award, MessageCircle } from "lucide-react"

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

const GLOBOS_IZQUIERDA = [
  {
    titulo: "Fabricación",
    detalle: "A medida en chapa galvanizada",
    icon: Factory,
    delay: "0s",
    mensaje: "Hola! Quiero consultar por FABRICACIÓN a medida de cortinas metálicas.",
  },
  {
    titulo: "Reparación",
    detalle: "Ejes, resortes, guías y trabas",
    icon: Wrench,
    delay: "0.35s",
    mensaje: "Hola! Necesito cotizar una REPARACIÓN de cortina metálica.",
  },
  {
    titulo: "Instalación",
    detalle: "Colocación profesional en obra/local",
    icon: Shield,
    delay: "0.7s",
    mensaje: "Hola! Me interesa solicitar INSTALACIÓN de cortina metálica.",
  },
]

const GLOBOS_DERECHA = [
  {
    titulo: "Automatización",
    detalle: "Motores Somfy, Pujol y Mofic",
    icon: Award,
    delay: "1.05s",
    mensaje: "Hola! Quiero información sobre AUTOMATIZACIÓN y motores para cortinas.",
  },
  {
    titulo: "Asesoramiento",
    detalle: "Medición y presupuesto sin cargo",
    icon: MessageCircle,
    delay: "1.4s",
    mensaje: "Hola! Necesito ASESORAMIENTO y presupuesto para mi proyecto.",
  },
  {
    titulo: "Urgencias 24/7",
    detalle: "Atención rápida los 365 días",
    icon: Clock,
    delay: "1.75s",
    mensaje: "Hola! Tengo una URGENCIA 24/7 con una cortina metálica.",
  },
]

export default function GlobosServicios() {
  const abrirWhatsApp = (mensaje) => {
    const url = `https://wa.me/${TELEFONO_WP}?text=${encodeURIComponent(mensaje)}`
    dispararConversionYRedirigir({
      url,
      eventName: "whatsapp_click",
      newTab: true,
    })
  }

  const renderColumna = (items, lado) => (
    <div
      className={`pointer-events-auto flex flex-col gap-2.5 sm:gap-3 w-36 sm:w-52 md:w-60 lg:w-64 overflow-visible ${
        lado === "izquierda" ? "items-start" : "items-end"
      }`}
    >
      {items.map((item) => {
        const Icono = item.icon
        return (
          <button
            key={item.titulo}
            type="button"
            onClick={() => abrirWhatsApp(item.mensaje)}
            style={{ animationDelay: item.delay }}
            className="tarjeta-flotante group relative w-full rounded-2xl bg-slate-950/90 hover:bg-blue-700/95 backdrop-blur-md text-white shadow-xl hover:shadow-blue-500/40 border border-blue-400/35 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2.5 sm:gap-3.5 text-left transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600/35 border border-blue-300/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Icono className="w-4 h-4 sm:w-5 sm:h-5 text-blue-200" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-xs sm:text-sm lg:text-base leading-snug text-white">
                {item.titulo}
              </div>
              <div className="text-[11px] sm:text-xs text-blue-100/85 leading-snug mt-0.5 line-clamp-2">
                {item.detalle}
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )

  return (
    <div
      aria-label="Accesos rápidos de servicios"
      className="pointer-events-none absolute inset-x-0 inset-y-0 my-auto h-fit z-10 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 overflow-visible"
    >
      <style jsx>{`
        @keyframes flotarRectangulo {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .tarjeta-flotante {
          animation: flotarRectangulo 4.5s ease-in-out infinite;
        }
      `}</style>

      {renderColumna(GLOBOS_IZQUIERDA, "izquierda")}
      {renderColumna(GLOBOS_DERECHA, "derecha")}
    </div>
  )
}