"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { products } from "@/data/products"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)

  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { toast } = useToast()
  const router = useRouter()

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">المنتج غير موجود</h1>
            <Button asChild>
              <Link href="/categories">تصفح المنتجات</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: product.image,
      },
      quantity,
    )
    toast({
      title: "تمت الإضافة إلى السلة",
      description: `${quantity} × ${product.name} تمت إضافته إلى سلتك`,
    })
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id && p.available)
    .slice(0, 4)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
            <ArrowRight className="ml-2 h-4 w-4" />
            رجوع
          </Button>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="mb-3">
                  <span className="text-sm text-muted-foreground">العلامة التجارية: </span>
                  <span className="text-lg font-semibold text-primary">{product.brand}</span>
                </div>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="outline">{product.categoryAr}</Badge>
                  <Badge variant="secondary">{product.subcategoryAr}</Badge>
                </div>
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">{product.name}</h1>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">{product.price.toFixed(2)} ر.س</span>
                <span className="text-lg text-muted-foreground">لكل {product.unitAr}</span>
              </div>

              <div>
                <h2 className="mb-2 text-lg font-semibold text-foreground">الوصف</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="space-y-4 rounded-lg border p-6">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">الكمية</Label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={!product.available}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      disabled={!product.available}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-lg font-semibold text-foreground">الإجمالي:</span>
                  <span className="text-2xl font-bold text-primary">{(product.price * quantity).toFixed(2)} ر.س</span>
                </div>

                <Button className="w-full" size="lg" onClick={handleAddToCart} disabled={!product.available}>
                  <ShoppingCart className="ml-2 h-5 w-5" />
                  {product.available ? "أضف إلى السلة" : "غير متوفر"}
                </Button>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">التوفر:</span>
                  {product.available ? (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary">
                      متوفر
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive">
                      غير متوفر
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 text-2xl font-bold text-foreground">منتجات مشابهة</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((related) => (
                  <Link key={related.id} href={`/products/${related.id}`}>
                    <div className="group overflow-hidden rounded-lg border transition-all hover:shadow-lg">
                      <div className="relative aspect-square bg-muted">
                        <Image
                          src={related.image || "/placeholder.svg"}
                          alt={related.name}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground group-hover:text-primary">{related.name}</h3>
                        <p className="mt-1 text-lg font-bold text-primary">{related.price.toFixed(2)} ر.س</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
