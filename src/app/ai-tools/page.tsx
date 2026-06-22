
import { MarketingNav } from "@/components/marketing/nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, FileText, Search, ClipboardList, ShieldAlert, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AiToolsMarketingPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>AI for Chiropractors</span>
          </div>
          <h1 className="font-headline text-4xl lg:text-7xl font-extrabold text-primary mb-8 tracking-tight">
            Automate your clinic's <br className="hidden md:block" /> administrative heavy lifting.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            From summarizing intake forms to generating educational blog posts, our specialized AI tools are designed for the modern chiropractic practice.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-primary h-14 px-8 text-lg font-bold" asChild>
              <Link href="/auth/register">Try AI Tools Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg" asChild>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </section>

        {/* Tools Showcase */}
        <section className="bg-white/50 border-y py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary mb-6">
                  Intake Form Summarization
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Stop spending 20 minutes reading raw intake text before every new patient visit. Our AI extracts chief complaints, medical history, and red flags instantly.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Extract chief complaints & symptoms",
                    "Highlight medical history red flags",
                    "Structured, searchable summaries",
                    "HIPAA-conscious data processing"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <div className="bg-green-100 p-1 rounded-full"><ClipboardList className="h-4 w-4 text-green-600" /></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5" asChild>
                  <Link href="/features">Learn more about intake <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="relative">
                <Card className="shadow-2xl overflow-hidden border-8 border-white/50">
                   <Image 
                    src="https://picsum.photos/seed/ai-show/800/600" 
                    alt="AI Intake Summarizer" 
                    width={800} 
                    height={600} 
                    className="w-full h-auto"
                    data-ai-hint="medical artificial intelligence"
                  />
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
           <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Blog Generator",
                description: "Create patient-facing educational content on topics like spinal health, posture, and rehab.",
                icon: FileText
              },
              {
                title: "SEO Assistant",
                description: "Automatically generate localized keywords and Google Business Profile posts to boost local traffic.",
                icon: Search
              },
              {
                title: "Clinic Copywriter",
                description: "Professional headlines and service descriptions that build trust without medical claims.",
                icon: Sparkles
              }
            ].map((tool, i) => (
              <Card key={i} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <tool.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Disclaimer section */}
        <section className="bg-amber-50 border-y border-amber-200 py-12">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="flex justify-center mb-4">
              <ShieldAlert className="h-10 w-10 text-amber-600" />
            </div>
            <h3 className="font-headline text-xl font-bold text-amber-900 mb-4">Important Medical Disclaimer</h3>
            <p className="text-amber-800 leading-relaxed text-sm">
              ChiroProxy AI tools are designed to support clinic administrative and marketing workflows only. These tools do NOT diagnose medical conditions, prescribe treatments, or provide medical advice. All AI-generated content must be reviewed and approved by a qualified healthcare professional before being used for patient care or publication.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
