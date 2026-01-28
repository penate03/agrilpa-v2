"use client"

import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, Printer } from "lucide-react"
import { allProducts } from "@/lib/products-data"

// Mock data for demonstration
const pedidosData: Record<string, any> = {
  "PED-001": {
    id: "PED-001",
    producto: "Tomates Frescos",
    cliente: "SuperMercado XYZ",
    cantidad: "500 kg",
    estado: "Entregado",
    fecha: "2024-11-01",
    total: "$2,500",
    detalles: {
      precioUnitario: "$5.00/kg",
      subtotal: "$2,500",
      impuesto: "$300",
      envio: "$0",
      totalFinal: "$2,800",
    },
    tracking: [
      { fecha: "2024-11-01 14:30", estado: "Entregado", ubicacion: "SuperMercado XYZ" },
      { fecha: "2024-10-31 09:15", estado: "En reparto", ubicacion: "Centro de distribución" },
      { fecha: "2024-10-30 16:45", estado: "En tránsito", ubicacion: "Puerto de salida" },
    ],
  },
  "PED-002": {
    id: "PED-002",
    producto: "Lechuga Orgánica",
    cliente: "Restaurante El Huerto",
    cantidad: "200 kg",
    estado: "En Tránsito",
    fecha: "2024-11-08",
    total: "$800",
    detalles: {
      precioUnitario: "$4.00/kg",
      subtotal: "$800",
      impuesto: "$96",
      envio: "$50",
      totalFinal: "$946",
    },
    tracking: [
      { fecha: "2024-11-08 10:00", estado: "En tránsito", ubicacion: "Ruta hacia destino" },
      { fecha: "2024-11-07 15:30", estado: "Recogido", ubicacion: "Granja de origen" },
    ],
  },
  "PED-003": {
    id: "PED-003",
    producto: "Azúcar de Caña Refinada",
    cliente: "Distribuidor Nacional",
    cantidad: "1000 kg",
    estado: "Preparación",
    fecha: "2024-11-10",
    total: "$3,500",
    detalles: {
      precioUnitario: "$3.50/kg",
      subtotal: "$3,500",
      impuesto: "$420",
      envio: "$100",
      totalFinal: "$4,020",
    },
    tracking: [{ fecha: "2024-11-10 08:00", estado: "Preparación", ubicacion: "Almacén de procesamiento" }],
  },
}

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string
  const pedido = pedidosData[orderId]

  if (!pedido) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Pedido no encontrado</h1>
        </div>
      </div>
    )
  }

  const getProductImage = (productName: string) => {
    const product = allProducts.find(
      (p) =>
        productName.toLowerCase().includes(p.name.toLowerCase()) ||
        p.name.toLowerCase().includes(productName.toLowerCase()),
    )
    return product?.image || "/generic-product-display.png"
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Preparación":
        return "bg-blue-100 text-blue-800"
      case "En Tránsito":
        return "bg-orange-100 text-orange-800"
      case "Entregado":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <p className="text-sm text-muted-foreground">Detalles del Pedido</p>
            <h1 className="text-3xl font-bold">{pedido.id}</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Descargar
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Imprimir
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side - Product Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información del Producto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-6">
                <div className="relative w-40 h-40 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={getProductImage(pedido.producto) || "/placeholder.svg"}
                    alt={pedido.producto}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold">{pedido.producto}</h2>
                    <p className="text-muted-foreground">{pedido.cantidad}</p>
                  </div>
                  <div className="space-y-2">
                    <p>
                      <span className="font-semibold">Cliente:</span> {pedido.cliente}
                    </p>
                    <p>
                      <span className="font-semibold">Fecha de Orden:</span> {pedido.fecha}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Estado:</span>
                      <Badge className={getEstadoColor(pedido.estado)}>{pedido.estado}</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Historial de Rastreo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pedido.tracking.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${index === 0 ? "bg-green-500" : "bg-gray-300"}`} />
                      {index < pedido.tracking.length - 1 && <div className="w-1 h-12 bg-gray-300 my-1" />}
                    </div>
                    <div className="pb-4">
                      <p className="font-semibold">{item.estado}</p>
                      <p className="text-sm text-muted-foreground">{item.fecha}</p>
                      <p className="text-sm text-muted-foreground">{item.ubicacion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side - Cost Summary */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Resumen de Costos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Precio Unitario:</span>
                  <span className="font-medium">{pedido.detalles.precioUnitario}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium">{pedido.detalles.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Impuestos (12%):</span>
                  <span className="font-medium">{pedido.detalles.impuesto}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envío:</span>
                  <span className="font-medium">{pedido.detalles.envio}</span>
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-primary">{pedido.detalles.totalFinal}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
