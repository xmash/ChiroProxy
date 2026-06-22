
import { MarketingNav } from "@/components/marketing/nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const templates = [
  {
    id: "family",
    name: "Family First Chiropractic",
    description: "Warm, welcoming design for all-ages clinics.",
    bestFor: "Family and General Practices",
    category: "Family",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-1")?.imageUrl
  },
  {
    id: "sports",
    name: "Performance Rehab Elite",
    description: "High-energy, athletic feel for sports specialists.",
    bestFor: "Sports and Rehab Clinics",
    category: "Sports",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-2")?.imageUrl
  },
  {
    id: "luxury",
    name: "The Wellness Sanctuary",
    description: "Premium, calm, and spa-like aesthetics.",
    bestFor: "Luxury and Holistic Centers",
    category: "Wellness",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-3")?.imageUrl
  },
  {
    id: "injury",
    name: "Recovery Accident Care",
    description: "Trust-focused, clear communication design.",
    bestFor: "Injury and Legal-related clinics",
    category: "Injury",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-1")?.imageUrl
  },
  {
    id: "solo",
    name: "The Modern Practitioner",
    description: "Minimalist layout for solo doctors.",
    bestFor: "Solo Practitioners",
    category: "Minimal",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-2")?.imageUrl
  },
  {
    id: "multi",
    name: "Metro Spine Centers",
    description: "Robust structure for multiple locations.",
    bestFor: "Multi-location Groups",
    category: "Corporate",
    image: PlaceHolderImages.find(img => img.id === "clinic-template-3")?.imageUrl
  }
]

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-headline text-4xl lg:text-5xl font-extrabold text-primary mb-6">
            Clinic-Ready Templates
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each template is fully customizable and designed for high conversion, accessibility, and HIPAA-ready workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Card key={template.id} className="overflow-hidden group border-2 border-transparent hover:border-primary/20 transition-all shadow-md">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image 
                  src={template.image || ""} 
                  alt={template.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-secondary text-primary border-none">
                    {template.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {template.name}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {template.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-medium text-muted-foreground mb-4">
                  Best for: <span className="text-foreground">{template.bestFor}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold">
                  Use this Template
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
