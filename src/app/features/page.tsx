
import { MarketingNav } from "@/components/marketing/nav"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Layout, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  Search, 
  Users,
  Code,
  Globe,
  Database
} from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      title: "Clinic Website Builder",
      description: "Intuitive, drag-and-drop platform designed specifically for chiropractic clinics. Includes pre-built components for team profiles, treatment pages, and patient education.",
      icon: Layout
    },
    {
      title: "AI-Powered Content Engine",
      description: "Never worry about what to write. Our AI assistant generates SEO-optimized blog posts, localized website copy, and educational materials in seconds.",
      icon: Sparkles
    },
    {
      title: "HIPAA-Conscious Infrastructure",
      description: "Built from the ground up with patient privacy in mind. Secure form handling, encrypted databases, and BAA options for enterprise clients.",
      icon: ShieldCheck
    },
    {
      title: "Smart Appointment Booking",
      description: "Streamline patient onboarding with integrated booking flows that connect directly to your clinic's management system or dashboard.",
      icon: Calendar
    },
    {
      title: "Local SEO Optimizer",
      description: "Dominate local search results. Our tools help you manage Google Business Profile updates and optimize for local chiropractic keywords automatically.",
      icon: Search
    },
    {
      title: "Patient Intake Summarizer",
      description: "Save hours on administrative work. Our AI analyzes raw intake form text and provides concise medical summaries, highlighting red flags and chief complaints.",
      icon: Users
    },
    {
      title: "White-Label Agency Tools",
      description: "Manage multiple clinic locations or your entire agency portfolio from a single, unified dashboard with customized branding.",
      icon: Globe
    },
    {
      title: "Developer API",
      description: "Need custom integrations? Our robust API allows you to connect your clinic data with external EHR, CRM, and marketing automation tools.",
      icon: Code
    },
    {
      title: "Analytics & Reporting",
      description: "Get real insights into your website's performance, lead conversion rates, and patient acquisition costs with built-in tracking.",
      icon: Database
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-headline text-4xl lg:text-6xl font-extrabold text-primary mb-6">
            Everything your clinic needs to <span className="text-accent underline decoration-primary/20 decoration-8 underline-offset-8">dominate</span> the digital space.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From first-click to final adjustment, ChiroProxy provides the tools to grow your practice and serve your patients better.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
