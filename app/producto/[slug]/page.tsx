"use client"

import { notFound, useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChatOverlay } from "@/components/chat-overlay"
import { Star, MapPin, MessageCircle, Check, ChevronLeft, FileText, ShoppingCart } from "lucide-react"
import { getProductBySlug, getProductsByCategory } from "@/lib/products-data"

// Helper function to check if a string is a valid UUID or numeric ID
const isValidId = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  const numberRegex = /^\d+$/
  return uuidRegex.test(str) || numberRegex.test(str)
}

export default function ProductPage() {
  const router = useRouter()
  const params = useParams()
  const slug = typeof params?.slug === "string" ? params.slug : ""

  // State for static and user products
  const staticProduct = getProductBySlug(slug)
  const [userProduct, setUserProduct] = useState<any>(null)
  // Determine if we need to fetch: Valid ID and not a static product
  const shouldFetch = isValidId(slug) && !staticProduct
  const [isLoading, setIsLoading] = useState(shouldFetch)
  const [notFoundError, setNotFoundError] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  // Fetch user product if slug is a UUID
  useEffect(() => {
    window.scrollTo(0, 0)

    if (isValidId(slug)) {
      setIsLoading(true)
      fetch(`/api/products/get-user-product-by-id?id=${slug}`, { cache: 'no-store' })
        .then(res => res.json())
        .then(data => {
          if (data.product) {
            // Parse company info from description if available
            let producerName = "Productor Local"
            let contactMethod = ""
            let contactInfo = ""

            const desc = data.product.description || ""
            const companyMatch = desc.match(/Empresa: (.*?)(\n|$)/)
            if (companyMatch) {
              producerName = companyMatch[1].trim()
            }

            const contactMatch = desc.match(/Contacto: (.*?) - (.*)/)
            if (contactMatch) {
              contactMethod = contactMatch[1].trim()
              contactInfo = contactMatch[2].trim()
            }

            // Transform user product to match static product structure
            const transformed = {
              id: data.product.id,
              name: data.product.title,
              category: data.product.category,
              producer: producerName,
              vendorId: data.product.user_id,
              location: data.product.country,
              country: data.product.country,
              description: data.product.description,
              fullDescription: data.product.description,
              price: data.product.price,
              minOrder: data.product.min_order,
              rating: 4.5,
              reviews: 0,
              image: data.product.image || "/placeholder.svg",
              verified: false,
              slug: data.product.id,
              packaging: data.product.packaging,
              packagingSize: `${data.product.packaging_size} kg`,
              contactMethod,
              contactInfo,
              specifications: [
                { label: "Origen", value: data.product.country },
                { label: "Categoría", value: data.product.category },
                { label: "Embalaje", value: data.product.packaging },
                { label: "Tamaño", value: `${data.product.packaging_size} kg` },
                { label: "Vendedor", value: producerName },
              ]
            }
            setUserProduct(transformed)
          } else {
            setNotFoundError(true)
          }
        })
        .catch(error => {
          console.error("[v0] Error fetching user product:", error)
          setNotFoundError(true)
        })
        .finally(() => {
          setIsLoading(false)
        })
    }
  }, [slug])

  // Determine which product to display
  const product = staticProduct || userProduct

  // Show loading state for user products
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando producto...</p>
        </div>
      </div>
    )
  }

  // Show 404 if product not found - only after loading is complete
  if (!isLoading && !product && slug) {
    if (notFoundError) {
      notFound()
    }
    // If it's a valid ID and we're not loading but have no product, it's a 404
    if (isValidId(slug) && !userProduct) {
      notFound()
    }
    // If it's not a valid ID and not a static product, it's a 404
    if (!isValidId(slug) && !staticProduct) {
      notFound()
    }
  }

  const relatedProducts = getProductsByCategory(product?.category || "")
    .filter((p) => p.id !== product?.id)
    .slice(0, 3)

  const handleContactVendor = () => {
    if ((product as any).contactMethod && (product as any).contactInfo) {
      alert(`Contactar vía ${(product as any).contactMethod}: ${(product as any).contactInfo}`)
    } else {
      setIsChatOpen(true)
    }
  }

  const handleBuy = () => {
    router.push(`/compra/${slug}`)
  }

  if (!product) return null

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/productos">
          <button className="flex items-center gap-2 text-primary hover:underline mb-8 font-medium">
            <ChevronLeft className="w-4 h-4" />
            Volver al catálogo
          </button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg overflow-hidden h-96 flex items-center justify-center">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
                  <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                {product.verified && (
                  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Verificado
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground ml-2">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} reseñas)</span>
            </div>

            <Card className="bg-primary/5 border border-primary/20 p-6">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Productor</p>
                  <p className="text-lg font-bold text-foreground">{product.producer}</p>
                </div>
                {(product as any).contactMethod && (product as any).contactInfo && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Contacto ({(product as any).contactMethod})
                    </p>
                    <p className="text-lg font-bold text-foreground overflow-hidden text-ellipsis">
                      {(product as any).contactInfo}
                    </p>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <p className="text-sm">{product.location}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-primary/10 border border-primary/30 p-6 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Precio</p>
                  <p className="text-2xl font-bold text-primary">
                    {product.price?.includes('$') ? product.price : `$${product.price}`}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">por kg</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Pedido mínimo</p>
                  <p className="text-2xl font-bold text-foreground">{product.minOrder}</p>
                  <p className="text-xs text-muted-foreground mt-1">kg</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tipo de Embalaje</p>
                  <p className="text-lg font-bold text-foreground">{product.packaging}</p>
                  <p className="text-xs text-muted-foreground mt-1">tipo de empaque</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tamaño de Embalaje</p>
                  <p className="text-lg font-bold text-foreground">{product.packagingSize}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="font-semibold text-primary">kg</span> por embalaje
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button
                  onClick={handleBuy}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-6 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Comprar
                </Button>
                <Button
                  onClick={handleContactVendor}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-6 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contactar Vendedor
                </Button>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-foreground py-6 flex items-center justify-center gap-2 border border-border">
                  <FileText className="w-5 h-5" />
                  Solicitar Cotización
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center pt-2">
                Para realizar una cotización o compra, necesitas ser un usuario verificado
              </p>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <Card className="bg-card border border-border p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Descripción del Producto</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">{product.fullDescription?.split("---")[0]}</p>
          </Card>
        </div>

        {product.specifications && product.specifications.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Especificaciones</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {product.specifications.map((spec: any, index: number) => (
                <Card key={index} className="bg-card border border-border p-6">
                  <p className="text-sm text-muted-foreground mb-2">{spec.label}</p>
                  <p className="font-semibold text-foreground">{spec.value}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Productos relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct) => (
                <Link key={relProduct.id} href={`/producto/${relProduct.slug}`}>
                  <Card className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full flex flex-col">
                    <div className="bg-gradient-to-br from-primary/5 to-primary/10 h-40 flex items-center justify-center overflow-hidden">
                      <img
                        src={relProduct.image || "/placeholder.svg"}
                        alt={relProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-foreground mb-2">{relProduct.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3 flex-1">{relProduct.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">
                          {relProduct.price?.includes('$') ? relProduct.price : `$${relProduct.price}`}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold">{relProduct.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {isChatOpen && (
        <ChatOverlay
          vendorName={product.producer}
          vendorId={product.vendorId}
          productName={product.name}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  )
}
