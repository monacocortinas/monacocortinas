export const TELEFONO_WP = "+5491144393030"
export const TELEFONO_TEL = "+5491144393030"
export const GOOGLE_ADS_ID = "AW-17509790251"

export function crearUrlWhatsApp({
  mensaje = "Hola, quiero consultar por cortinas metálicas.",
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

export function dispararConversionYRedirigir({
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