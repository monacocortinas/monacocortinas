"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

const RUTA_MP3 = "/audio/ambiente.mp3"

export default function ReproductorMusica() {
  const audioRef = useRef(null)
  const pausadoManualmenteRef = useRef(false)
  const volumenPrevioRef = useRef(0.25)

  const [sonando, setSonando] = useState(false)
  const [volumen, setVolumen] = useState(0.25)
  const [sinAudio, setSinAudio] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.muted = false
    audio.volume = volumen
    audio.load()

    const intentarReproducir = async () => {
      if (pausadoManualmenteRef.current) return
      audio.muted = false
      audio.volume = volumen > 0 ? volumen : 0.25
      if (!audio.paused) {
        setSonando(true)
        setSinAudio(false)
        removerListeners()
        return
      }
      try {
        await audio.play()
        setSonando(true)
        setSinAudio(false)
        removerListeners()
      } catch {
        setSonando(false)
      }
    }

    const alInteractuar = (e) => {
      if (e?.target?.closest?.("[data-reproductor-musica]")) return
      intentarReproducir()
    }

    const alCambiarVisibilidad = () => {
      if (document.visibilityState === "visible") {
        intentarReproducir()
      }
    }

    const removerListeners = () => {
      window.removeEventListener("pointerdown", alInteractuar)
      window.removeEventListener("touchstart", alInteractuar)
      window.removeEventListener("keydown", alInteractuar)
      window.removeEventListener("scroll", alInteractuar)
      window.removeEventListener("focus", intentarReproducir)
      document.removeEventListener("visibilitychange", alCambiarVisibilidad)
    }

    intentarReproducir()

    window.addEventListener("pointerdown", alInteractuar, { passive: true })
    window.addEventListener("touchstart", alInteractuar, { passive: true })
    window.addEventListener("keydown", alInteractuar)
    window.addEventListener("scroll", alInteractuar, { passive: true })
    window.addEventListener("focus", intentarReproducir)
    document.addEventListener("visibilitychange", alCambiarVisibilidad)

    return () => {
      removerListeners()
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = false
    audio.volume = volumen
  }, [volumen])

  const alternarSonido = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      pausadoManualmenteRef.current = true
      audio.pause()
      setSonando(false)
      return
    }

    pausadoManualmenteRef.current = false
    const volEfectivo =
      volumen > 0
        ? volumen
        : volumenPrevioRef.current > 0
          ? volumenPrevioRef.current
          : 0.25
    setVolumen(volEfectivo)
    audio.muted = false
    audio.volume = volEfectivo

    if (audio.readyState === 0) {
      audio.load()
    }

    try {
      await audio.play()
      setSonando(true)
      setSinAudio(false)
    } catch {
      setSonando(false)
      setSinAudio(true)
    }
  }

  const manejarVolumen = async (e) => {
    const nuevoVol = Number.parseFloat(e.target.value)
    setVolumen(nuevoVol)
    if (nuevoVol > 0) {
      volumenPrevioRef.current = nuevoVol
    }

    const audio = audioRef.current
    if (!audio) return
    audio.muted = false
    audio.volume = nuevoVol

    if (nuevoVol > 0 && audio.paused && !pausadoManualmenteRef.current) {
      try {
        await audio.play()
        setSonando(true)
        setSinAudio(false)
      } catch {
        // Espera interacción directa
      }
    }
  }

  const activo = sonando && volumen > 0 && !sinAudio

  return (
    <div
      data-reproductor-musica
      className="group fixed bottom-2.5 left-2.5 z-40 flex items-center rounded-full bg-slate-950/70 hover:bg-slate-950/90 backdrop-blur-sm border border-slate-800/70 p-0.5 text-white shadow transition-all duration-200"
    >
      <audio
        ref={audioRef}
        src={RUTA_MP3}
        loop
        preload="auto"
        onPlay={() => {
          setSonando(true)
          setSinAudio(false)
        }}
        onPause={() => setSonando(false)}
        onError={() => setSinAudio(true)}
        onCanPlay={() => setSinAudio(false)}
      />

      <button
        type="button"
        onClick={alternarSonido}
        aria-label={activo ? "Pausar música de fondo" : "Reproducir música de fondo"}
        title={sinAudio ? "Archivo no encontrado" : activo ? "Pausar música" : "Activar música"}
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors cursor-pointer ${
          activo
            ? "bg-sky-500 text-slate-950"
            : sinAudio
              ? "bg-red-950/80 text-red-300"
              : "bg-slate-800/80 text-slate-300 hover:text-white"
        }`}
      >
        {activo ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
      </button>

      <div className="w-0 overflow-hidden group-hover:w-16 group-focus-within:w-16 transition-all duration-200 flex items-center">
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={volumen}
          onChange={manejarVolumen}
          aria-label="Volumen de la música"
          title={`Volumen: ${Math.round(volumen * 100)}%`}
          className="ml-1.5 mr-1.5 w-12 h-1 accent-sky-400 bg-slate-700 rounded-lg cursor-pointer"
        />
      </div>
    </div>
  )
}