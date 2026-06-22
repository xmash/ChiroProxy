
import { MarketingNav } from "@/components/marketing/nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Check, ShieldCheck, Sparkles } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const tiers = [
    {
      name: "Starter",
      price: "$49",
      description: "Perfect for solo practitioners just getting started online.",
      features: [
        "1 Clinic Website",
        "3 Basic Templates",
        "Contact Form Management",
        "Basic SEO Tools",
        "Standard Hosting",
        "Community Support"
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Growth",
      price: "$129",
      description: "Everything you need to scale your patient acquisition.",
      features: [
        "Up to 3 Websites",
        "All Premium Templates",
        "AI Website Copy Generator",
        "AI Blog Assistant (5/mo)",
        "Advanced Local SEO Tool",
        "Priority Support",
        "HIPAA-Conscious Security"
      ],
      cta: "Get Started",
      popular: true
    },
    {
      name: "Pro / Agency",
      price: "$299",
      description: "For multi-location clinics and marketing agencies.",
      features: [
        "Unlimited Websites",
        "White-Label Options",
        "Full AI Intake Summaries",
        "Unlimited AI Content",
        "Multi-User Team Access",
        "Dedicated Account Manager",
        "BAA Support Available"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-headline text-4xl lg:text-5xl font-extrabold text-primary mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your clinic's stage. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`relative flex flex-col h-full border-2 ${tier.popular ? 'border-primary shadow-xl scale-105 z-10' : 'border-transparent shadow-md'}`}>
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> MOST POPULAR
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-primary">{tier.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <CardDescription className="mt-4">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6">
                <Button className={`w-full h-12 font-bold ${tier.popular ? 'bg-primary' : 'bg-accent'}`} asChild>
                  <Link href="/auth/register">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            All plans include SSL, HIPAA-ready architecture, and automated daily backups.
          </p>
        </div>
      </main>
    </div>
  )
}
