"use client"

import { useState, useTransition } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { devolverPrestamo } from "@/app/actions/prestamos"
import { Laptop, User, Calendar, ArrowLeftRight, Loader2, ClipboardList } from "lucide-react"
import { toast } from "sonner"

interface PrestamoActivo {
  id: number
  netbookId: number | null
  netbookNumero: number
  netbookNombre: string
  docenteNombre: string
  docenteApellido: string
  curso: string
  division: string
  fechaSolicitud: Date
  observacion: string | null
}

interface PrestamosActivosProps {
  prestamos: PrestamoActivo[]
}

export function PrestamosActivos({ prestamos }: PrestamosActivosProps) {
  const [selectedPrestamo, setSelectedPrestamo] = useState<PrestamoActivo | null>(null)
  const [observacionDevolucion, setObservacionDevolucion] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleDevolucion = () => {
    if (!selectedPrestamo) return

    startTransition(async () => {
      try {
        await devolverPrestamo(selectedPrestamo.id, observacionDevolucion)
        setIsOpen(false)
        setSelectedPrestamo(null)
        setObservacionDevolucion("")
        toast.success("Devolución registrada exitosamente")
      } catch (error) {
        toast.error("Error al registrar la devolución")
      }
    })
  }

  if (prestamos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Préstamos Activos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <Laptop className="h-12 w-12 mb-4 opacity-50" />
            <p>No hay préstamos activos en este momento</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Préstamos Activos
          </span>
          <Badge variant="secondary">{prestamos.length} activos</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Netbook</TableHead>
                <TableHead>Docente</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Fecha Solicitud</TableHead>
                <TableHead>Observación</TableHead>
                <TableHead className="text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prestamos.map((prestamo) => (
                <TableRow key={prestamo.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Laptop className="h-4 w-4 text-amber-600" />
                      <span className="font-medium">
                        #{prestamo.netbookNumero.toString().padStart(2, "0")}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {prestamo.docenteApellido}, {prestamo.docenteNombre}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {prestamo.curso} {prestamo.division}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      {format(new Date(prestamo.fechaSolicitud), "dd/MM/yyyy HH:mm", {
                        locale: es,
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <span className="text-sm text-muted-foreground truncate block">
                      {prestamo.observacion || "-"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog open={isOpen && selectedPrestamo?.id === prestamo.id} onOpenChange={(open) => {
                      setIsOpen(open)
                      if (!open) {
                        setSelectedPrestamo(null)
                        setObservacionDevolucion("")
                      }
                    }}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedPrestamo(prestamo)}
                        >
                          <ArrowLeftRight className="h-4 w-4 mr-1" />
                          Devolver
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirmar Devolución</DialogTitle>
                          <DialogDescription>
                            Registrar devolución de la Netbook #{prestamo.netbookNumero.toString().padStart(2, "0")} 
                            prestada a {prestamo.docenteApellido}, {prestamo.docenteNombre}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="obs-devolucion">
                              Observación de devolución (opcional)
                            </Label>
                            <Textarea
                              id="obs-devolucion"
                              value={observacionDevolucion}
                              onChange={(e) => setObservacionDevolucion(e.target.value)}
                              placeholder="Ej: Devuelto en buen estado, batería baja, etc."
                              rows={3}
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setIsOpen(false)}
                            disabled={isPending}
                          >
                            Cancelar
                          </Button>
                          <Button
                            onClick={handleDevolucion}
                            disabled={isPending}
                          >
                            {isPending ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Registrando...
                              </>
                            ) : (
                              "Confirmar Devolución"
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
