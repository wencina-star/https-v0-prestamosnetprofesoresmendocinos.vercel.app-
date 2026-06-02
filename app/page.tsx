import { getNetbooks, getPrestamosActivos, getHistorialPrestamos } from "@/app/actions/prestamos"
import { PrestamoForm } from "@/components/prestamo-form"
import { PrestamosActivos } from "@/components/prestamos-activos"
import { HistorialPrestamos } from "@/components/historial-prestamos"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ClipboardList, History, Laptop } from "lucide-react"
import Image from "next/image"
import { Toaster } from "@/components/ui/sonner"

export default async function Home() {
  const [netbooks, prestamosActivos, historial] = await Promise.all([
    getNetbooks(),
    getPrestamosActivos(),
    getHistorialPrestamos(),
  ])

  return (
    <main className="min-h-screen bg-background">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="border-b bg-[#2d6a8a]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-escuela.jpeg"
              alt="Logo Escuela 4-163 Profesores Mendocinos"
              width={70}
              height={70}
              className="rounded-full border-2 border-white shadow-lg"
            />
            <div className="text-white">
              <h1 className="text-xl sm:text-2xl font-bold">
                Escuela 4-163 Profesores Mendocinos
              </h1>
              <p className="text-sm sm:text-base text-white/80">
                Sistema de Préstamos de Netbooks
              </p>
              <p className="text-xs text-white/60 italic">
                En vuelo hacia un futuro mejor
              </p>
              <p className="text-[8px] text-white/50 mt-1">
                Sebastián Encina - Administrador de red
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="solicitar" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="solicitar" className="flex items-center gap-2">
              <Laptop className="h-4 w-4" />
              <span className="hidden sm:inline">Solicitar</span>
            </TabsTrigger>
            <TabsTrigger value="activos" className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Activos</span>
              {prestamosActivos.length > 0 && (
                <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs text-white">
                  {prestamosActivos.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="historial" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">Historial</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="solicitar">
            <PrestamoForm netbooks={netbooks} />
          </TabsContent>

          <TabsContent value="activos">
            <PrestamosActivos prestamos={prestamosActivos} />
          </TabsContent>

          <TabsContent value="historial">
            <HistorialPrestamos prestamos={historial} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t bg-[#2d6a8a] mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-white/80">
            Escuela 4-163 Profesores Mendocinos - Sistema de Préstamos de Netbooks
          </p>
        </div>
      </footer>
    </main>
  )
}
