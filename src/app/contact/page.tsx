
"use client"

import { MarketingNav } from "@/components/marketing/nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-headline text-4xl lg:text-5xl font-extrabold text-primary mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our clinic growth specialists are ready to help you optimize your digital presence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="grid gap-6">
              {[
                { icon: Mail, label: "Email us", value: "support@chiroproxy.com" },
                { icon: Phone, label: "Call us", value: "+1 (888) 555-CHIR" },
                { icon: MapPin, label: "Office", value: "100 Innovation Way, Denver, CO" },
                { icon: MessageSquare, label: "Live Chat", value: "Available 9am - 5pm MST" }
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-sm flex items-center p-6 gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase">{item.label}</p>
                    <p className="text-lg font-medium text-primary">{item.value}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
              <h3 className="font-headline text-xl font-bold mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Security First
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                If you are a current customer with a technical support request related to sensitive patient data, please use our secure ticketing system within your dashboard.
              </p>
            </div>
          </div>

          <Card className="shadow-xl">
            <CardHeader className="bg-muted/30 pb-8">
              <CardTitle className="text-2xl">Send us a Message</CardTitle>
              <CardDescription>Tell us about your clinic and goals.</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Dr. Sarah" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Miller" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input id="email" type="email" placeholder="sarah@clinic.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clinic">Clinic Name</Label>
                <Input id="clinic" placeholder="Main Street Chiropractic" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea id="message" placeholder="Tell us what you're looking for..." className="min-h-[150px]" />
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 h-12 text-lg font-bold">
                Submit Inquiry
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
