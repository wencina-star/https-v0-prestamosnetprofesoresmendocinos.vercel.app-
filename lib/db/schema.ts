import { pgTable, serial, integer, varchar, timestamp, text } from "drizzle-orm/pg-core"

export const netbooks = pgTable("netbooks", {
  id: serial("id").primaryKey(),
  numero: integer("numero").notNull().unique(),
  nombre: varchar("nombre", { length: 100 }).notNull(),
  estado: varchar("estado", { length: 20 }).default("disponible"),
  createdAt: timestamp("created_at").defaultNow(),
})

export const prestamos = pgTable("prestamos", {
  id: serial("id").primaryKey(),
  netbookId: integer("netbook_id").references(() => netbooks.id, { onDelete: "cascade" }),
  docenteNombre: varchar("docente_nombre", { length: 100 }).notNull(),
  docenteApellido: varchar("docente_apellido", { length: 100 }).notNull(),
  curso: varchar("curso", { length: 20 }).notNull(),
  division: varchar("division", { length: 20 }).notNull(),
  fechaSolicitud: timestamp("fecha_solicitud").notNull().defaultNow(),
  fechaDevolucion: timestamp("fecha_devolucion"),
  observacion: text("observacion"),
  estado: varchar("estado", { length: 20 }).default("activo"),
  createdAt: timestamp("created_at").defaultNow(),
})

export type Netbook = typeof netbooks.$inferSelect
export type Prestamo = typeof prestamos.$inferSelect
