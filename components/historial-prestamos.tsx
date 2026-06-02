"use client"

import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Laptop, User, Calendar, History, CheckCircle, Clock } from "lucide-react"

interface PrestamoHistorial {
  id: number
  netbookId: number | null
  netbookNumero: number
  netbookNombre: string
  docenteNombre: string
  docenteApellido: string
  curso: string
  division: string
  fechaSolicitud: Date
  fechaDevolucion: Date | null
  observacion: string | null
  estado: string | null
}

interface HistorialPrestamosProps {
  prestamos: PrestamoHistorial[]
}

export function HistorialPrestamos({ prestamos }: HistorialPrestamosProps) {
  if (prestamos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Historial de Préstamos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <History className="h-12 w-12 mb-4 opacity-50" />
            <p>No hay registros en el historial</p>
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
            <History className="h-5 w-5" />
            Historial de Préstamos
          </span>
          <Badge variant="secondary">{prestamos.length} registros</Badge>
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
                <TableHead>Fecha Devolución</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Observación</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prestamos.map((prestamo) => (
                <TableRow key={prestamo.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Laptop className="h-4 w-4 text-muted-foreground" />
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
                  <TableCell>
                    {prestamo.fechaDevolucion ? (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {format(new Date(prestamo.fechaDevolucion), "dd/MM/yyyy HH:mm", {
                          locale: es,
                        })}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {prestamo.estado === "devuelto" ? (
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Devuelto
                      </Badge>
                    ) : (
                      <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                        <Clock className="h-3 w-3 mr-1" />
                        Activo
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <span className="text-sm text-muted-foreground truncate block">
                      {prestamo.observacion || "-"}
                    </span>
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
