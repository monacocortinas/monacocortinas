import type { Metadata } from "next"

interface SEOMetaTagsProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: "website" | "article" | "product" | "service"
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
}

export function generateSEOMetadata({
  title = "🥇 Mónaco Cortinas Metálicas - Líderes en Seguridad Buenos Aires",
  description = "🏆 LÍDERES en cortinas metálicas premium ✅ +20 años experiencia ✅ Fabricación propia ✅ Instalación 24/7 ✅ Garantía extendida ✅ Presupuesto GRATIS",
  keywords = [],
  image = "https://monacocortinas.com/images/og-image-main.jpg",
  url = "https://monacocortinas.com",
  type = "website",
  publishedTime,
  modifiedTime,
  section,
  tags = [],
}: SEOMetaTagsProps): Metadata {
  const baseKeywords = [
    "cortinas metálicas buenos aires",
    "fabricación cortinas metálicas",
    "instalación cortinas 24hs",
    "reparación cortinas emergencia",
    "cortinas automatizadas motor",
    "monaco cortinas metalicas",
    "cortinas comerciales industriales",
    "herrería especializada",
    "seguridad comercial",
    "presupuesto gratis cortinas",
  ]

  const allKeywords = [...baseKeywords, ...keywords]

  return {
    title,
    description,
    keywords: allKeywords,
    openGraph: {
      title,
      description,
      url,
      siteName: "Mónaco Cortinas Metálicas",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "es_AR",
      type: type === "article" ? "article" : "website",
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(section && { section }),
      ...(tags.length > 0 && { tags }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      site: "@MonacoCortinas",
      creator: "@MonacoCortinas",
    },
    alternates: {
      canonical: url,
    },
    other: {
      "article:author": "Mónaco Cortinas Metálicas",
      "article:publisher": "https://www.facebook.com/MonacoCortinas",
      "business:contact_data:phone_number": "+549-11-4439-3030",
      "business:contact_data:email": "Monaco.cor@gmail.com",
      "geo.region": "AR-B",
      "geo.placename": "El Jagüel, Buenos Aires",
      "geo.position": "-34.84384;-58.5061296",
    },
  }
}

export function StructuredData({ type = "homepage", data = {} }: { type?: string; data?: any }) {
  const getStructuredData = () => {
    const baseOrganization = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://monacocortinas.com/#business",
      name: "Mónaco Cortinas Metálicas",
      alternateName: ["Monaco Cortinas", "Mónaco Cortinas", "Monaco Cortinas Metálicas"],
      description:
        "Empresa líder en fabricación e instalación de cortinas metálicas premium con más de 20 años de experiencia en Buenos Aires",
      url: "https://monacocortinas.com",
      telephone: "+54-9-11-4439-3030",
      email: "Monaco.cor@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mariano Castex 100",
        addressLocality: "El Jagüel",
        addressRegion: "Buenos Aires",
        postalCode: "B1805",
        addressCountry: "AR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -34.84384,
        longitude: -58.5061296,
      },
      openingHours: "Mo-Su 00:00-23:59",
      priceRange: "$$-$$$",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "247",
        bestRating: "5",
      },
    }

    switch (type) {
      case "service":
        return {
          "@context": "https://schema.org",
          "@type": "Service",
          name: data.name || "Fabricación de Cortinas Metálicas",
          description: data.description || "Servicio profesional de fabricación e instalación de cortinas metálicas",
          provider: baseOrganization,
          areaServed: "Buenos Aires, Argentina",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Servicios de Cortinas Metálicas",
            itemListElement: data.services || [],
          },
        }

      case "product":
        return {
          "@context": "https://schema.org",
          "@type": "Product",
          name: data.name || "Cortina Metálica Premium",
          description: data.description || "Cortina metálica de máxima calidad con garantía extendida",
          brand: {
            "@type": "Brand",
            name: "Mónaco Cortinas Metálicas",
          },
          manufacturer: baseOrganization,
          offers: {
            "@type": "Offer",
            price: data.price || "120000",
            priceCurrency: "ARS",
            availability: "https://schema.org/InStock",
            seller: baseOrganization,
          },
        }

      case "faq":
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: data.questions || [],
        }

      default:
        return {
          "@context": "https://schema.org",
          "@graph": [
            baseOrganization,
            {
              "@type": "WebSite",
              "@id": "https://monacocortinas.com/#website",
              url: "https://monacocortinas.com",
              name: "Mónaco Cortinas Metálicas",
              publisher: { "@id": "https://monacocortinas.com/#business" },
              potentialAction: {
                "@type": "SearchAction",
                target: "https://monacocortinas.com/?s={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
          ],
        }
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData()),
      }}
    />
  )
}