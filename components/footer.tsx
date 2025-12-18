import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold text-foreground">سوق الطازج</h3>
            <p className="text-sm text-muted-foreground">
              مصدرك الموثوق للفواكه والخضروات الطازجة مع التوصيل إلى باب منزلك.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">تسوق</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/categories?category=fruits" className="text-muted-foreground hover:text-primary">
                  الفواكه
                </Link>
              </li>
              <li>
                <Link href="/categories?category=vegetables" className="text-muted-foreground hover:text-primary">
                  الخضروات
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-primary">
                  جميع المنتجات
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">الشركة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">الدعم</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  الشحن
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  الإرجاع
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} سوق الطازج. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
