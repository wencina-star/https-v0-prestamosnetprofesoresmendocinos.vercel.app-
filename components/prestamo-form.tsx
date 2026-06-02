"use client"

import { useState, useTransition, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { NetbookGrid } from "./netbook-grid"
import { FechaHoraActual } from "./fecha-hora-actual"
import { crearPrestamo } from "@/app/actions/prestamos"
import type { Netbook } from "@/lib/db/schema"
import { Loader2, Send, Calendar, Clock } from "lucide-react"
import { toast } from "sonner"

interface PrestamoFormProps {
  netbooks: Netbook[]
}

const cursos = ["1", "2", "3", "4", "5"]
const divisiones = ["1", "2", "3"]

export function PrestamoForm({ netbooks }: PrestamoFormProps) {
  const [selectedNetbook, setSelectedNetbook] = useState<number | null>(null)
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [curso, setCurso] = useState("")
  const [division, setDivision] = useState("")
  const [observacion, setObservacion] = useState("")
  const [fechaPrestamo, setFechaPrestamo] = useState("")
  const [horaPrestamo, setHoraPrestamo] = useState("")
  const [isPending, startTransition] = useTransition()

  // Establecer fecha y hora actual por defecto
  useEffect(() => {
    const now = new Date()
    const fecha = now.toISOString().split("T")[0]
    const hora = now.toTimeString().slice(0, 5)
    setFechaPrestamo(fecha)
    setHoraPrestamo(hora)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedNetbook || !nombre || !apellido || !curso || !division || !fechaPrestamo || !horaPrestamo) {
      toast.error("Por favor complete todos los campos obligatorios")
      return
    }

    // Combinar fecha y hora en un Date
    const fechaHoraSolicitud = new Date(`${fechaPrestamo}T${horaPrestamo}:00`)

    startTransition(async () => {
      try {
        await crearPrestamo({
          netbookId: selectedNetbook,
          docenteNombre: nombre,
          docenteApellido: apellido,
          curso,
          division,
          observacion: observacion || undefined,
          fechaSolicitud: fechaHoraSolicitud,
        })
        
        // Reset form
        setSelectedNetbook(null)
        setNombre("")
        setApellido("")
        setCurso("")
        setDivision("")
        setObservacion("")
        // Resetear a fecha/hora actual
        const now = new Date()
        setFechaPrestamo(now.toISOString().split("T")[0])
        setHoraPrestamo(now.toTimeString().slice(0, 5))
        
        toast.success("Préstamo registrado exitosamente")
      } catch (error) {
        toast.error("Error al registrar el préstamo")
      }
    })
  }

  const netbookSeleccionada = netbooks.find((n) => n.id === selectedNetbook)
  const disponibles = netbooks.filter((n) => n.estado === "disponible").length

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <span>Solicitar Préstamo</span>
          <span className="text-sm font-normal text-muted-foreground">
            {disponibles} de {netbooks.length} disponibles
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Fecha y Hora del Préstamo */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Fecha y Hora del Préstamo</Label>
            <FechaHoraActual />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label htmlFor="fechaPrestamo" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Fecha del Préstamo *
                </Label>
                <Input
                  id="fechaPrestamo"
                  type="date"
                  value={fechaPrestamo}
                  onChange={(e) => setFechaPrestamo(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="horaPrestamo" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Hora del Préstamo *
                </Label>
                <Input
                  id="horaPrestamo"
                  type="time"
                  value={horaPrestamo}
                  onChange={(e) => setHoraPrestamo(e.target.value)}
                  required
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Puede programar el préstamo para una fecha y hora futura si lo necesita.
            </p>
          </div>
          {/* Netbook Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Seleccione una Netbook
              {netbookSeleccionada && (
                <span className="ml-2 text-emerald-600 font-medium">
                  - {netbookSeleccionada.nombre} seleccionada
                </span>
              )}
            </Label>
            <NetbookGrid
              netbooks={netbooks}
              selectedId={selectedNetbook}
              onSelect={setSelectedNetbook}
            />
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-emerald-500" /> Disponible
              </span>
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-amber-500" /> Prestada
              </span>
            </div>
          </div>

          {/* Teacher Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del Docente *</Label>
              <Input
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ingrese el nombre"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellido">Apellido del Docente *</Label>
              <Input
                id="apellido"
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
                placeholder="Ingrese el apellido"
                required
              />
            </div>
          </div>

          {/* Course and Division */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="curso">Curso *</Label>
              <Select value={curso} onValueChange={setCurso}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione el curso" />
                </SelectTrigger>
                <SelectContent>
                  {cursos.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="division">División *</Label>
              <Select value={division} onValueChange={setDivision}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione la división" />
                </SelectTrigger>
                <SelectContent>
                  {divisiones.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Observation */}
          <div className="space-y-2">
            <Label htmlFor="observacion">Observación (opcional)</Label>
            <Textarea
              id="observacion"
              value={observacion}
              onChange={(e) => setObservacion(e.target.value)}
              placeholder="Agregue cualquier detalle adicional..."
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isPending || !selectedNetbook}
            size="lg"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Registrando...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Registrar Préstamo
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
