
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, ExternalLink, Settings, MoreVertical, Plus } from "lucide-react"
import Image from "next/image"

const sites = [
  {
    id: "1",
    name: "Main Street Chiropractic",
    url: "mainstreetchiro.chiroproxy.com",
    status: "Published",
    template: "Family First",
    lastUpdated: "2 days ago",
    image: "https://picsum.photos/seed/site1/600/400"
  },
  {
    id: "2",
    name: "Westside Wellness",
    url: "westside.chiroproxy.com",
    status: "Draft",
    template: "Performance Rehab",
    lastUpdated: "5 hours ago",
    image: "https://picsum.photos/seed/site2/600/400"
  }
]

export default function SitesPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary mb-2">Clinic Websites</h1>
          <p className="text-muted-foreground">Manage your clinic locations and their web presence.</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" /> New Website
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sites.map((site) => (
          <Card key={site.id} className="overflow-hidden shadow-sm">
            <div className="relative aspect-video">
              <Image 
                src={site.image} 
                alt={site.name} 
                fill 
                className="object-cover"
                data-ai-hint="medical website"
              />
              <Badge 
                className={`absolute top-4 right-4 ${site.status === "Published" ? "bg-green-500" : "bg-amber-500"}`}
              >
                {site.status}
              </Badge>
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{site.name}</CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription className="flex items-center gap-1">
                <Globe className="h-3 w-3" /> {site.url}
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="text-xs text-muted-foreground space-y-1">
                <p>Template: <span className="text-foreground font-medium">{site.template}</span></p>
                <p>Last updated: <span className="text-foreground font-medium">{site.lastUpdated}</span></p>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t pt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Settings className="mr-2 h-3 w-3" /> Edit Site
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <ExternalLink className="mr-2 h-3 w-3" /> View Live
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
