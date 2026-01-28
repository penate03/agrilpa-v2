"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Calendar } from "lucide-react"
import { allProducts } from "@/lib/products-data"

export default function PedidosPage() {
  const [pedidos] = useState([
    {
      id: "PED-001",
      producto: "Tomates Frescos",
      cliente: "SuperMercado XYZ",
      cantidad: "500 kg",
      estado: "Entregado",
      fecha: "2024-11-01",
      total: "$2,500",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "PED-002",
      producto: "Lechuga Orgánica",
      cliente: "Restaurante El Huerto",
      cantidad: "200 kg",
      estado: "En Tránsito",
      fecha: "2024-11-08",
      total: "$800",
      image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "PED-003",
      producto: "Azúcar de Caña Refinada",
      cliente: "Distribuidor Nacional",
      cantidad: "1000 kg",
      estado: "Preparación",
      fecha: "2024-11-10",
      total: "$3,500",
      image: "https://images.unsplash.com/photo-1612152605347-f93296cb657d?auto=format&fit=crop&w=500&q=60",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const getEstadoBadge = (estado: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      Preparación: "default",
      "En Tránsito": "secondary",
      Entregado: "secondary",
    }
    return variants[estado] || "default"
  }

  const getProductImage = (productName: string) => {
    const product = allProducts.find(
      (p) =>
        productName.toLowerCase().includes(p.name.toLowerCase()) ||
        p.name.toLowerCase().includes(productName.toLowerCase()),
    )
    return product?.image || "/generic-product-display.png"
  }

  const filteredPedidos = pedidos.filter((ped) => {
    const matchesSearch =
      ped.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ped.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ped.id.toLowerCase().includes(searchTerm.toLowerCase())

    const pedDate = new Date(ped.fecha)
    const matchesDateRange =
      (!startDate || pedDate >= new Date(startDate)) && (!endDate || pedDate <= new Date(endDate))

    return matchesSearch && matchesDateRange
  })

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Pedidos</h1>
        <p className="text-muted-foreground">Gestiona y visualiza todos tus pedidos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{filteredPedidos.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Preparación</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">
              {filteredPedidos.filter((ped) => ped.estado === "Preparación").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">En Tránsito</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">
              {filteredPedidos.filter((ped) => ped.estado === "En Tránsito").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Entregados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {filteredPedidos.filter((ped) => ped.estado === "Entregado").length}
            </p>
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
          <CardTitle>Mis Pedidos</CardTitle>
          <CardDescription>Historial completo de pedidos</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredPedidos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron pedidos</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPedidos.map((ped) => (
                <Link key={ped.id} href={`/dashboard/pedidos/${ped.id}`}>
                  <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    {/* Product Image */}
                    <div className="relative w-full h-40 bg-muted overflow-hidden">
                      <Image
                        src={ped.image || getProductImage(ped.producto) || "/placeholder.svg"}
                        alt={ped.producto}
                        fill
                        className="object-cover hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground font-medium">{ped.id}</p>
                        <p className="font-semibold text-foreground line-clamp-1">{ped.producto}</p>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground">{ped.cliente}</p>
                        <p className="text-xs text-muted-foreground">{ped.cantidad}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div>
                          <p className="text-lg font-bold">{ped.total}</p>
                          <p className="text-xs text-muted-foreground">{ped.fecha}</p>
                        </div>
                        <Badge variant={getEstadoBadge(ped.estado)} className="whitespace-nowrap">
                          {ped.estado}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
