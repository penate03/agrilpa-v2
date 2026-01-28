"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"

interface Publication {
  id: string
  title: string
  category: string
  price: string
  quantity: string
  description: string
  country: string
  minOrder: string
  maturity?: string
  status: "activa" | "pausada" | "vendida"
  createdAt: string
  views: number
  image?: string
}

export default function EditarPublicacionPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [formData, setFormData] = useState<Publication>({
    id: params.id,
    title: "Tomates Frescos Orgánicos",
    category: "Frutas y Verduras",
    price: "$2.50/kg",
    quantity: "500 kg",
    description: "Tomates frescos de alta calidad, cultivados orgánicamente sin pesticidas",
    country: "El Salvador",
    minOrder: "100 kg",
    maturity: "Maduro",
    status: "activa",
    createdAt: "2024-01-15",
    views: 124,
    image: "/tomates-frescos-org-nicos.jpg",
  })

  const [imagePreview, setImagePreview] = useState<string>(formData.image || "")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setImagePreview(result)
        setFormData((prev) => ({
          ...prev,
          image: result,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !formData.title ||
      !formData.category ||
      !formData.price ||
      !formData.quantity ||
      !formData.description ||
      !formData.country ||
      !formData.minOrder
    ) {
      alert("Por favor completa todos los campos requeridos")
      return
    }

    alert("Publicación actualizada exitosamente")
    router.push("/dashboard/mis-publicaciones")
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()} className="bg-transparent">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Editar Publicación</h1>
          <p className="text-muted-foreground mt-1">Actualiza los detalles de tu producto</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información del Producto</CardTitle>
          <CardDescription>Modifica los detalles de tu publicación</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Foto del Producto</label>
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg
                          className="w-8 h-8 mb-2 text-muted-foreground"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <p className="mb-2 text-sm text-muted-foreground">
                          <span className="font-semibold">Haz clic para cambiar imagen</span>
                        </p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, GIF (máx. 10MB)</p>
                      </div>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>
                {imagePreview && (
                  <div className="w-24 h-24 rounded-md overflow-hidden border border-border">
                    <img
                      src={imagePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Título del Producto</label>
                <Input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Ej: Tomates Frescos Orgánicos"
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Categoría</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona una categoría</option>
                  <option value="Frutas">Frutas</option>
                  <option value="Verduras">Verduras</option>
                  <option value="Café">Café</option>
                  <option value="Cacao">Cacao</option>
                  <option value="Cereales">Cereales</option>
                  <option value="Especias">Especias</option>
                  <option value="Lácteos">Lácteos</option>
                  <option value="Aceites">Aceites</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Precio</label>
                <Input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Ej: $2.50/kg"
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Cantidad Disponible</label>
                <Input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="Ej: 500 kg"
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">País de Origen</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Selecciona un país</option>
                  <option value="El Salvador">El Salvador</option>
                  <option value="Honduras">Honduras</option>
                  <option value="Guatemala">Guatemala</option>
                  <option value="Nicaragua">Nicaragua</option>
                  <option value="Costa Rica">Costa Rica</option>
                  <option value="Panamá">Panamá</option>
                  <option value="México">México</option>
                  <option value="Colombia">Colombia</option>
                  <option value="Ecuador">Ecuador</option>
                  <option value="Perú">Perú</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Pedido Mínimo</label>
                <Input
                  type="text"
                  name="minOrder"
                  value={formData.minOrder}
                  onChange={handleInputChange}
                  placeholder="Ej: 100 kg"
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Tipo de Maduración <span className="text-xs text-muted-foreground">(Opcional)</span>
              </label>
              <select
                name="maturity"
                value={formData.maturity}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Sin especificar</option>
                <option value="Verde">Verde</option>
                <option value="Semi-maduro">Semi-maduro</option>
                <option value="Maduro">Maduro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Descripción del Producto</label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe tu producto, características, origen, etc."
                rows={4}
                className="w-full"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Guardar Cambios
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1 bg-transparent">
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
