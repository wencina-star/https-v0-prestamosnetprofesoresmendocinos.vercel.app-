"use client"

import { useEffect, useState } from "react"
import { Calendar, Clock } from "lucide-react"

export function FechaHoraActual() {
  const [fechaHora, setFechaHora] = useState<Date | null>(null)

  useEffect(() => {
    setFechaHora(new Date())
    
    const intervalo = setInterval(() => {
      setFechaHora(new Date())
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  if (!fechaHora) {
    return (
      <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg animate-pulse">
        <div className="h-5 w-32 bg-muted rounded" />
        <div className="h-5 w-24 bg-muted rounded" />
      </div>
    )
  }

  const formatearFecha = (fecha: Date) => {
    return fecha.toLocaleDateString("es-AR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatearHora = (fecha: Date) => {
    return fecha.toLocaleTimeString("es-AR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-[#2d6a8a]/10 border border-[#2d6a8a]/20 rounded-lg">
      <div className="flex items-center gap-2 text-foreground">
        <Calendar className="h-5 w-5 text-[#2d6a8a]" />
        <span className="font-medium capitalize">{formatearFecha(fechaHora)}</span>
      </div>
      <div className="hidden sm:block text-muted-foreground">|</div>
      <div className="flex items-center gap-2 text-foreground">
        <Clock className="h-5 w-5 text-[#2d6a8a]" />
        <span className="font-mono text-lg font-semibold">{formatearHora(fechaHora)}</span>
      </div>
    </div>
  )
}
