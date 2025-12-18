import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Users, Award, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground text-balance md:text-5xl">عن سوق الطازج</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                شريكك الموثوق للمنتجات الطازجة وعالية الجودة مع التوصيل إلى باب منزلك
              </p>
            </div>

            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p>
                مرحباً بك في سوق الطازج، حيث نؤمن بأن الجميع يستحق الحصول على فواكه وخضروات طازجة وعالية الجودة. منذ
                تأسيسنا، التزمنا بتوصيل المنتجات الطازجة من المزرعة مباشرة إلى منزلك.
              </p>
              <p>
                نعمل مباشرة مع المزارعين المحليين والموردين الموثوقين لضمان أن كل منتج يلبي معايير الجودة الصارمة لدينا.
                مهمتنا بسيطة: جعل الأكل الصحي مريحاً ومتاحاً للجميع.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Leaf className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">طازج وعضوي</h3>
                  <p className="text-muted-foreground">
                    نوفر فقط المنتجات الأكثر طازجة، مع العديد من الخيارات العضوية المتاحة
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-accent/10 p-4">
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">المزارعون المحليون</h3>
                  <p className="text-muted-foreground">دعم المجتمعات الزراعية المحلية والزراعة المستدامة</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">جودة مضمونة</h3>
                  <p className="text-muted-foreground">ضمان الرضا 100% أو استرجاع أموالك، بدون أسئلة</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-accent/10 p-4">
                    <Heart className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">خدمة العملاء</h3>
                  <p className="text-muted-foreground">فريق دعم متخصص جاهز للمساعدة في أي أسئلة أو استفسارات</p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-lg bg-primary/5 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-foreground">وعدنا</h2>
              <p className="text-muted-foreground text-pretty">
                كل منتج نوصله يتم اختياره وفحصه بعناية لضمان أنه يلبي معاييرنا العالية. لن نكون راضين إلا إذا كنت راضياً،
                ونحن ندعم كل ما نبيعه بضمان الرضا 100%.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
