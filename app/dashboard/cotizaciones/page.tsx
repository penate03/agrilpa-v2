"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileDown, MessageSquare, Plus, Search, Calendar } from 'lucide-react'

interface Quote {
  id: string
  producto: string
  publicacionId: string
  cliente: string
  usuarioId: string
  cantidad: string
  precioUnitario: string
  estado: "Pendiente" | "Aceptada" | "Rechazada"
  fecha: string
  monto: string
  notas?: string
}

export default function CotizacionesPage() {
  const [cotizaciones] = useState<Quote[]>([
    {
      id: "COT-001",
      producto: "Tomates Frescos",
      publicacionId: "1",
      cliente: "SuperMercado XYZ",
      usuarioId: "USER-123",
      cantidad: "500 kg",
      precioUnitario: "$5.00",
      estado: "Pendiente",
      fecha: "2024-11-10",
      monto: "$2,500",
    },
    {
      id: "COT-002",
      producto: "Lechuga Orgánica",
      publicacionId: "2",
      cliente: "Restaurante El Huerto",
      usuarioId: "USER-456",
      cantidad: "200 kg",
      precioUnitario: "$4.00",
      estado: "Aceptada",
      fecha: "2024-11-08",
      monto: "$800",
    },
    {
      id: "COT-003",
      producto: "Papas Premium",
      publicacionId: "3",
      cliente: "Distribuidor Nacional",
      usuarioId: "USER-789",
      cantidad: "1000 kg",
      precioUnitario: "$3.50",
      estado: "Rechazada",
      fecha: "2024-11-05",
      monto: "$3,500",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const getEstadoBadge = (estado: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      Pendiente: "default",
      Aceptada: "secondary",
      Rechazada: "destructive",
    }
    return variants[estado] || "default"
  }

  const filteredCotizaciones = cotizaciones.filter((cot) => {
    const matchesSearch = 
      cot.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cot.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cot.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cot.usuarioId.toLowerCase().includes(searchTerm.toLowerCase())

    const cotDate = new Date(cot.fecha)
    const matchesDateRange = 
      (!startDate || cotDate >= new Date(startDate)) &&
      (!endDate || cotDate <= new Date(endDate))

    return matchesSearch && matchesDateRange
  })

  const totalCotizaciones = filteredCotizaciones.length
  const pendientes = filteredCotizaciones.filter((cot) => cot.estado === "Pendiente").length
  const aceptadas = filteredCotizaciones.filter((cot) => cot.estado === "Aceptada").length

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Cotizaciones</h1>
          <p className="text-muted-foreground">Gestiona todas tus cotizaciones y ofertas</p>
        </div>
        <Link href="/dashboard/cotizaciones/nueva">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nueva Cotización
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Cotizaciones</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalCotizaciones}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-600">{pendientes}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Aceptadas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{aceptadas}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtros de Búsqueda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por producto, cliente, ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="date"
                placeholder="Fecha inicial"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="date"
                placeholder="Fecha final"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mis Cotizaciones</CardTitle>
          <CardDescription>Historial de cotizaciones enviadas</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredCotizaciones.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-2">No se encontraron cotizaciones</p>
              <p className="text-sm text-muted-foreground mb-4">Intenta ajustar los filtros de búsqueda</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCotizaciones.map((cot) => (
                <div
                  key={cot.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold">{cot.producto}</p>
                      <Badge variant="outline" className="text-xs">
                        {cot.id}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {cot.cliente} • {cot.cantidad}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Usuario ID: {cot.usuarioId} • Precio unitario: {cot.precioUnitario}
                    </p>
                    <p className="text-xs text-muted-foreground">{cot.fecha}</p>
                    {cot.notas && <p className="text-xs text-muted-foreground mt-2 italic">Notas: {cot.notas}</p>}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-lg">{cot.monto}</p>
                      <Badge variant={getEstadoBadge(cot.estado)}>{cot.estado}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileDown className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
