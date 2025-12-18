"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { products, categories } from "@/data/products"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"

export default function CategoriesPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  const searchQuery = searchParams.get("search") || ""

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all")
  const [priceRange, setPriceRange] = useState([0, 20])
  const { addToCart } = useCart()
  const { toast } = useToast()

  const maxPrice = Math.max(...products.map((p) => p.price))

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false
      }

      // Subcategory filter
      if (selectedSubcategory !== "all" && product.subcategory !== selectedSubcategory) {
        return false
      }

      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false
      }

      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }

      return true
    })
  }, [selectedCategory, selectedSubcategory, priceRange, searchQuery])

  const currentSubcategories = useMemo(() => {
    if (selectedCategory === "all") return []
    const category = categories.find((c) => c.id === selectedCategory)
    return category?.subcategories || []
  }, [selectedCategory])

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: product.image,
      },
      1,
    )
    toast({
      title: "تمت الإضافة إلى السلة",
      description: `تمت إضافة ${product.name} إلى سلة التسوق`,
    })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="mb-8 text-3xl font-bold text-foreground">
            {searchQuery ? `نتائج البحث عن "${searchQuery}"` : "جميع المنتجات"}
          </h1>

          <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
            {/* Filters Sidebar */}
            <aside className="space-y-6">
              <div>
                <h3 className="mb-3 text-lg font-semibold text-foreground">الفئة</h3>
                <div className="space-y-2">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedCategory("all")
                      setSelectedSubcategory("all")
                    }}
                  >
                    جميع المنتجات
                  </Button>
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => {
                        setSelectedCategory(category.id)
                        setSelectedSubcategory("all")
                      }}
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>
              </div>

              {currentSubcategories.length > 0 && (
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground">الفئة الفرعية</h3>
                  <div className="space-y-2">
                    <Button
                      variant={selectedSubcategory === "all" ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setSelectedSubcategory("all")}
                    >
                      الكل
                    </Button>
                    {currentSubcategories.map((subcategory) => (
                      <Button
                        key={subcategory}
                        variant={selectedSubcategory === subcategory ? "default" : "ghost"}
                        className="w-full justify-start text-sm"
                        onClick={() => setSelectedSubcategory(subcategory)}
                      >
                        {subcategory}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="mb-3 text-lg font-semibold text-foreground">نطاق السعر</h3>
                <div className="space-y-4">
                  <Slider
                    min={0}
                    max={maxPrice}
                    step={0.5}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0].toFixed(2)}</span>
                    <span>${priceRange[1].toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setSelectedCategory("all")
                  setSelectedSubcategory("all")
                  setPriceRange([0, maxPrice])
                }}
              >
                مسح الفلاتر
              </Button>
            </aside>

            {/* Products Grid */}
            <div>
              <p className="mb-6 text-muted-foreground">
                عرض {filteredProducts.length} {filteredProducts.length === 1 ? "منتج" : "منتجات"}
              </p>
              {filteredProducts.length === 0 ? (
                <div className="rounded-lg border border-dashed p-12 text-center">
                  <p className="text-muted-foreground">لا توجد منتجات تطابق معايير البحث.</p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={() => handleAddToCart(product)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
