
import Image from "next/image"
import Link from "next/link"
import { MarketingNav } from "@/components/marketing/nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  FileText, 
  Search, 
  ShieldCheck, 
  Layout, 
  ArrowRight 
} from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const dashboardImg = PlaceHolderImages.find(img => img.id === "hero-dashboard")

  return (
    <div className="relative min-h-screen bg-background">
      <MarketingNav />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                <span>Now with AI Patient Intake Summarizer</span>
              </div>
              <h1 className="font-headline text-5xl lg:text-6xl font-extrabold text-primary leading-[1.1] mb-6">
                White-Label Websites for Modern Chiropractic Clinics
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-xl">
                Launch branded chiropractor websites with templates, booking, AI assistants, SEO, patient forms, and clinic-ready backend tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90" asChild>
                  <Link href="/auth/register">Start Free Trial</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary text-primary hover:bg-primary/5" asChild>
                  <Link href="/templates">View Templates</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-[2rem] blur-3xl opacity-30" />
              <Card className="relative border-2 border-white/50 shadow-2xl overflow-hidden rounded-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image 
                  src={dashboardImg?.imageUrl || ""} 
                  alt={dashboardImg?.description || ""}
                  width={1200}
                  height={800}
                  className="w-full h-auto"
                  data-ai-hint="medical dashboard"
                />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-white/50 border-y">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-headline text-3xl lg:text-4xl font-bold text-primary mb-16">
            Everything your clinic needs to thrive online
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Clinic Website Builder",
                description: "Stunning, responsive templates designed specifically for chiropractic practices.",
                icon: Layout
              },
              {
                title: "AI Patient Assistant",
                description: "Generate clinic copy, blog posts, and educational content in seconds with AI.",
                icon: Sparkles
              },
              {
                title: "HIPAA-Conscious Forms",
                description: "Secure intake forms and appointment flows built for healthcare compliance.",
                icon: ShieldCheck
              },
              {
                title: "Smart Booking",
                description: "Streamlined appointment requests and lead management in one dashboard.",
                icon: Calendar
              },
              {
                title: "Local SEO Optimizer",
                description: "Get found in local searches with AI-driven local SEO keyword tools.",
                icon: Search
              },
              {
                title: "White-Label Platform",
                description: "Manage multiple clinic locations or an entire agency's client base.",
                icon: CheckCircle2
              }
            ].map((feature, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow text-left">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-6">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-headline text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Placeholder */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale contrast-125">
            <span className="text-2xl font-bold text-muted-foreground">WellnessFirst</span>
            <span className="text-2xl font-bold text-muted-foreground">ChiroGroup</span>
            <span className="text-2xl font-bold text-muted-foreground">HealthHub</span>
            <span className="text-2xl font-bold text-muted-foreground">SpinePoint</span>
            <span className="text-2xl font-bold text-muted-foreground">ActiveCare</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-primary rounded-[2.5rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-white mb-8 relative z-10">
              Ready to grow your practice?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto relative z-10">
              Join hundreds of chiropractic clinics using ChiroProxy to automate their website, intake, and local SEO.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Button size="lg" className="h-14 px-10 bg-white text-primary hover:bg-white/90 font-bold" asChild>
                <Link href="/auth/register">Start Free Trial</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 border-white text-white hover:bg-white/10" asChild>
                <Link href="/contact">Book a Demo</Link>
              </Button>
            </div>
            
            <p className="mt-8 text-white/60 text-sm flex items-center justify-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              HIPAA-Conscious Architecture & Multi-Tenant Security
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold text-primary tracking-tight">ChiroProxy</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The premier white-label platform for chiropractic growth.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/templates">Templates</Link></li>
              <li><Link href="/ai-tools">AI Tools</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Compliance</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/hipaa">HIPAA & Security</Link></li>
              <li><Link href="/legal/privacy">Privacy Policy</Link></li>
              <li><Link href="/legal/terms">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact">Support</Link></li>
              <li><Link href="/contact">Sales</Link></li>
              <li><Link href="/blog">Resources</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ChiroProxy. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
