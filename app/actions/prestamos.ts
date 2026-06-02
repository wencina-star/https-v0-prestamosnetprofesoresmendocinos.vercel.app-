"use server"

import { db } from "@/lib/db"
import { netbooks, prestamos } from "@/lib/db/schema"
import { eq, desc, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function getNetbooks() {
  return db.select().from(netbooks).orderBy(netbooks.numero)
}

export async function getPrestamosActivos() {
  return db
    .select({
      id: prestamos.id,
      netbookId: prestamos.netbookId,
      netbookNumero: netbooks.numero,
      netbookNombre: netbooks.nombre,
      docenteNombre: prestamos.docenteNombre,
      docenteApellido: prestamos.docenteApellido,
      curso: prestamos.curso,
      division: prestamos.division,
      fechaSolicitud: prestamos.fechaSolicitud,
      observacion: prestamos.observacion,
    })
    .from(prestamos)
    .innerJoin(netbooks, eq(prestamos.netbookId, netbooks.id))
    .where(eq(prestamos.estado, "activo"))
    .orderBy(desc(prestamos.fechaSolicitud))
}

export async function getHistorialPrestamos() {
  return db
    .select({
      id: prestamos.id,
      netbookId: prestamos.netbookId,
      netbookNumero: netbooks.numero,
      netbookNombre: netbooks.nombre,
      docenteNombre: prestamos.docenteNombre,
      docenteApellido: prestamos.docenteApellido,
      curso: prestamos.curso,
      division: prestamos.division,
      fechaSolicitud: prestamos.fechaSolicitud,
      fechaDevolucion: prestamos.fechaDevolucion,
      observacion: prestamos.observacion,
      estado: prestamos.estado,
    })
    .from(prestamos)
    .innerJoin(netbooks, eq(prestamos.netbookId, netbooks.id))
    .orderBy(desc(prestamos.fechaSolicitud))
}

export async function crearPrestamo(data: {
  netbookId: number
  docenteNombre: string
  docenteApellido: string
  curso: string
  division: string
  observacion?: string
  fechaSolicitud?: Date
}) {
  // Update netbook status
  await db
    .update(netbooks)
    .set({ estado: "prestada" })
    .where(eq(netbooks.id, data.netbookId))

  // Create loan record
  await db.insert(prestamos).values({
    netbookId: data.netbookId,
    docenteNombre: data.docenteNombre,
    docenteApellido: data.docenteApellido,
    curso: data.curso,
    division: data.division,
    observacion: data.observacion || null,
    fechaSolicitud: data.fechaSolicitud || new Date(),
    estado: "activo",
  })

  revalidatePath("/")
}

export async function devolverPrestamo(prestamoId: number, observacionDevolucion?: string) {
  // Get the loan to find the netbook
  const prestamo = await db
    .select()
    .from(prestamos)
    .where(eq(prestamos.id, prestamoId))
    .limit(1)

  if (prestamo.length === 0) {
    throw new Error("Préstamo no encontrado")
  }

  // Update loan with return date and observation
  const currentObservacion = prestamo[0].observacion || ""
  const newObservacion = observacionDevolucion 
    ? currentObservacion 
      ? `${currentObservacion} | Devolución: ${observacionDevolucion}`
      : `Devolución: ${observacionDevolucion}`
    : currentObservacion

  await db
    .update(prestamos)
    .set({
      estado: "devuelto",
      fechaDevolucion: new Date(),
      observacion: newObservacion || null,
    })
    .where(eq(prestamos.id, prestamoId))

  // Update netbook status back to available
  if (prestamo[0].netbookId) {
    await db
      .update(netbooks)
      .set({ estado: "disponible" })
      .where(eq(netbooks.id, prestamo[0].netbookId))
  }

  revalidatePath("/")
}
