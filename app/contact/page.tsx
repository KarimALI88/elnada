"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "تم إرسال الرسالة!",
      description: "سنتواصل معك في أقرب وقت ممكن.",
    })

    setIsSubmitting(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground text-balance md:text-5xl">اتصل بنا</h1>
              <p className="text-lg text-muted-foreground">لديك سؤال؟ يسعدنا أن نسمع منك.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">الهاتف</h3>
                  <p className="text-sm text-muted-foreground" dir="ltr">
                    +1 (555) 123-4567
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-accent/10 p-4">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">البريد الإلكتروني</h3>
                  <p className="text-sm text-muted-foreground" dir="ltr">
                    hello@freshmarket.com
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">العنوان</h3>
                  <p className="text-sm text-muted-foreground">شارع السوق 123، المدينة، الرمز البريدي 12345</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم *</Label>
                      <Input id="name" required placeholder="اسمك" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني *</Label>
                      <Input id="email" type="email" required placeholder="your@email.com" dir="ltr" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">الموضوع *</Label>
                    <Input id="subject" required placeholder="كيف يمكننا مساعدتك؟" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">الرسالة *</Label>
                    <Textarea id="message" required placeholder="أخبرنا المزيد عن استفسارك..." rows={6} />
                  </div>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
                    {isSubmitting ? "جارِ الإرسال..." : "إرسال الرسالة"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
