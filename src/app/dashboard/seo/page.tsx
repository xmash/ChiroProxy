
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search, TrendingUp, MapPin, ExternalLink, Sparkles, Loader2 } from "lucide-react"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip 
} from "recharts"
import { useState } from "react"

const rankingData = [
  { keyword: "Chiropractor Denver", rank: 3 },
  { keyword: "Back Pain Relief", rank: 8 },
  { keyword: "Neck Adjustment", rank: 5 },
  { keyword: "Sports Rehab", rank: 12 },
  { keyword: "Prenatal Chiro", rank: 2 },
]

export default function SeoPage() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-primary mb-2">Local SEO Assistant</h1>
        <p className="text-muted-foreground">Optimize your local visibility and Google Business Profile.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Keyword Visibility</CardTitle>
            <CardDescription>Your current Google Search rankings in Denver, CO.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rankingData} layout="vertical">
                  <XAxis type="number" domain={[0, 20]} reversed />
                  <YAxis 
                    dataKey="keyword" 
                    type="category" 
                    width={150}
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value) => [`Rank #${value}`, 'Ranking']}
                  />
                  <Bar 
                    dataKey="rank" 
                    fill="currentColor" 
                    radius={[0, 4, 4, 0]} 
                    className="fill-accent" 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <MapPin className="mr-2 h-4 w-4 text-primary" /> Manage Locations
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4 text-green-500" /> View Search Console
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <ExternalLink className="mr-2 h-4 w-4 text-blue-500" /> GBP Dashboard
            </Button>
            
            <div className="pt-4 border-t">
              <div className="bg-primary/5 p-4 rounded-xl border border-primary/20">
                <p className="text-xs font-bold text-primary mb-2 uppercase">AI Insight</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Your ranking for "Sports Rehab" dropped. Consider generating a blog post on "Athletic Performance Recovery".
                </p>
                <Button size="sm" className="w-full bg-primary h-8 text-xs">Fix Now</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Localized Content</CardTitle>
          <CardDescription>Create GBP posts or Service Page copy optimized for your area.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" defaultValue="Denver, CO" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Content Type</Label>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="gbp">Google Business Profile Post</option>
                  <option value="meta">Meta Description</option>
                  <option value="service">Local Service Page</option>
                </select>
              </div>
              <Button type="button" className="bg-accent w-full" disabled={loading}>
                <Sparkles className="mr-2 h-4 w-4" /> Generate Local Content
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-6 flex flex-col items-center justify-center text-center opacity-50">
              <Search className="h-8 w-8 mb-2" />
              <p className="text-sm">Generated localized content will appear here.</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
