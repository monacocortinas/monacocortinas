"use client"

import { useEffect } from "react"

type GtagFn = (
  command: "event" | "config" | "js" | "set",
  targetOrEventName: string | Date,
  params?: Record<string, unknown>
) => void

interface LayoutShiftEntry extends PerformanceEntry {
  value: number
  hadRecentInput: boolean
}

function sendWebVital(name: string, value: number, eventCategory: string) {
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag
  if (typeof gtag === "function") {
    gtag("event", "web_vitals", {
      name,
      value: Math.round(value),
      event_category: eventCategory,
    })
  }
}

export function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") {
      return
    }

    try {
      // LCP - Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        const lastEntry = entries[entries.length - 1]
        if (lastEntry) {
          sendWebVital("LCP", lastEntry.startTime, "Web Vitals")
        }
      })
      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true })

      // FID - First Input Delay
      const fidObserver = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          const timing = entry as PerformanceEventTiming
          if (typeof timing.processingStart === "number") {
            const fidValue = timing.processingStart - entry.startTime
            console.log("[Performance] FID:", fidValue)
            sendWebVital("FID", fidValue, "Web Vitals")
          }
        })
      })
      fidObserver.observe({ type: "first-input", buffered: true })

      // CLS - Cumulative Layout Shift
      let clsValue = 0
      const clsObserver = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          const shift = entry as LayoutShiftEntry
          if (!shift.hadRecentInput && typeof shift.value === "number") {
            clsValue += shift.value
          }
        })
        sendWebVital("CLS", clsValue * 1000, "Web Vitals")
      })
      clsObserver.observe({ type: "layout-shift", buffered: true })

      return () => {
        lcpObserver.disconnect()
        fidObserver.disconnect()
        clsObserver.disconnect()
      }
    } catch {
      // Ignorar si el navegador no soporta algún tipo de entry
    }
  }, [])

  return null
}