"use client"

import { useState } from "react"
import { Laptop, CheckCircle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Netbook } from "@/lib/db/schema"

interface NetbookGridProps {
  netbooks: Netbook[]
  selectedId: number | null
  onSelect: (id: number) => void
}

export function NetbookGrid({ netbooks, selectedId, onSelect }: NetbookGridProps) {
  return (
    <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
      {netbooks.map((netbook) => {
        const isDisponible = netbook.estado === "disponible"
        const isSelected = selectedId === netbook.id
        
        return (
          <button
            key={netbook.id}
            onClick={() => isDisponible && onSelect(netbook.id)}
            disabled={!isDisponible}
            className={cn(
              "relative flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all",
              isDisponible
                ? isSelected
                  ? "border-emerald-500 bg-emerald-50 shadow-md"
                  : "border-border bg-card hover:border-emerald-300 hover:bg-emerald-50/50 cursor-pointer"
                : "border-amber-300 bg-amber-50 cursor-not-allowed opacity-70"
            )}
          >
            <Laptop
              className={cn(
                "h-6 w-6 mb-1",
                isDisponible
                  ? isSelected
                    ? "text-emerald-600"
                    : "text-muted-foreground"
                  : "text-amber-600"
              )}
            />
            <span
              className={cn(
                "text-xs font-semibold",
                isDisponible
                  ? isSelected
                    ? "text-emerald-700"
                    : "text-foreground"
                  : "text-amber-700"
              )}
            >
              {netbook.numero.toString().padStart(2, "0")}
            </span>
            {isDisponible ? (
              <CheckCircle className="absolute -top-1 -right-1 h-4 w-4 text-emerald-500" />
            ) : (
              <Clock className="absolute -top-1 -right-1 h-4 w-4 text-amber-500" />
            )}
          </button>
        )
      })}
    </div>
  )
}
