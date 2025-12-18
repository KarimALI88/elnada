"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Product } from "@/data/products"
import { ShoppingCart } from "lucide-react"

interface ProductCardProps {
  product: Product
  onAddToCart?: () => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          {!product.available && (
            <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground">غير متوفر</Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`}>
          <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </Link>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <div>
          <p className="text-xl font-bold text-primary">{product.price.toFixed(2)} ر.س</p>
          <p className="text-xs text-muted-foreground">لكل {product.unitAr}</p>
        </div>
        <Button
          size="icon"
          onClick={onAddToCart}
          disabled={!product.available}
          className="bg-primary hover:bg-primary/90"
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="sr-only">أضف إلى السلة</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
