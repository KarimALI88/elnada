"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { products } from "@/data/products"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Leaf, Truck, Shield, ArrowRight } from "lucide-react"

export default function HomePage() {
  const { addToCart } = useCart()
  const { toast } = useToast()

  const featuredProducts = products.filter((p) => p.available).slice(0, 8)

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
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
                  منتجات طازجة توصل إلى باب منزلك
                </h1>
                <p className="text-lg text-muted-foreground text-pretty md:text-xl">
                  فواكه وخضروات عالية الجودة، مختارة بعناية لضمان الطازجية. تسوق من مجموعتنا الواسعة واستمتع بالمنتجات
                  الطبيعية.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                    <Link href="/categories">
                      تسوق الآن
                      <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/about">اعرف المزيد</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-square lg:aspect-auto lg:h-[500px]">
                <Image
                  src="/fresh-fruits-and-vegetables-basket.jpg"
                  alt="منتجات طازجة"
                  fill
                  className="object-cover rounded-lg shadow-xl"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-none shadow-none">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Leaf className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">طازج 100%</h3>
                  <p className="text-muted-foreground">
                    نحصل على منتجاتنا مباشرة من مزارع موثوقة لضمان أقصى درجات الطازجية
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-none">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-accent/10 p-4">
                    <Truck className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">توصيل سريع</h3>
                  <p className="text-muted-foreground">خدمة التوصيل في نفس اليوم متاحة للطلبات قبل الظهر</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-none">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">جودة مضمونة</h3>
                  <p className="text-muted-foreground">ضمان الرضا 100% أو استرجاع أموالك</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-foreground text-balance md:text-4xl">تسوق حسب الفئة</h2>
              <p className="mt-2 text-muted-foreground">تصفح مجموعتنا الواسعة من المنتجات الطازجة</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Link href="/categories?category=fruits" className="group relative overflow-hidden rounded-lg">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/assorted-fresh-fruits.jpg"
                    alt="فواكه"
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-foreground/20" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                    <h3 className="text-2xl font-bold">الفواكه</h3>
                    <p className="mt-1 text-background/90">طازجة وغريبة</p>
                  </div>
                </div>
              </Link>
              <Link href="/categories?category=vegetables" className="group relative overflow-hidden rounded-lg">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/assorted-fresh-vegetables.png"
                    alt="خضروات"
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-foreground/20" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                    <h3 className="text-2xl font-bold">الخضروات</h3>
                    <p className="mt-1 text-background/90">عضوية وموسمية</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-foreground text-balance md:text-4xl">المنتجات المميزة</h2>
              <p className="mt-2 text-muted-foreground">الاختيارات الشائعة من مجموعتنا</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={() => handleAddToCart(product)} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild size="lg" variant="outline">
                <Link href="/categories">عرض جميع المنتجات</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
