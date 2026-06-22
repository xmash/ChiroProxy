
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, FileText, Search, GraduationCap, ClipboardList, Loader2, AlertTriangle } from "lucide-react"
import { 
  generateClinicWebsiteContent, 
  GenerateClinicWebsiteContentOutput 
} from "@/ai/flows/generate-clinic-website-content"
import {
  generateChiropracticBlogPost,
  GenerateChiropracticBlogPostOutput
} from "@/ai/flows/generate-chiropractic-blog-post"

export default function AiToolsPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleGenerateWebsiteContent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    try {
      const output = await generateClinicWebsiteContent({
        clinicName: formData.get("clinicName") as string,
        clinicServices: formData.get("clinicServices") as string,
        pageType: formData.get("pageType") as any,
        tone: formData.get("tone") as string,
        additionalInfo: formData.get("additionalInfo") as string,
      })
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateBlog = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    try {
      const output = await generateChiropracticBlogPost({
        topic: formData.get("topic") as string,
        tone: formData.get("tone") as any,
        length: "medium",
        keywords: (formData.get("keywords") as string).split(",").map(k => k.trim()),
      })
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-primary mb-2">AI Patient Assistant</h1>
        <p className="text-muted-foreground">Generate high-quality, clinic-specific content in seconds.</p>
      </div>

      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="pt-6 flex items-start gap-4">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-1" />
          <div className="text-sm text-amber-800">
            <p className="font-bold mb-1">Medical Disclaimer</p>
            <p>This AI tool is designed to support administrative and educational workflows only. It should NOT diagnose, prescribe, or provide medical advice. All content generated must be reviewed by a qualified healthcare professional before use.</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="website" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
          <TabsTrigger value="website">Website Copy</TabsTrigger>
          <TabsTrigger value="blog">Blog Generator</TabsTrigger>
          <TabsTrigger value="intake">Intake Summarizer</TabsTrigger>
          <TabsTrigger value="seo">Local SEO</TabsTrigger>
        </TabsList>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <TabsContent value="website" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Page Content Generator</CardTitle>
                  <CardDescription>Generate copy for About Us, Services, or FAQ pages.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleGenerateWebsiteContent} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="clinicName">Clinic Name</Label>
                      <Input id="clinicName" name="clinicName" defaultValue="Main Street Chiropractic" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="clinicServices">Primary Services</Label>
                      <Textarea id="clinicServices" name="clinicServices" placeholder="Adjustment, spinal decompression, massage therapy..." required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pageType">Page Type</Label>
                        <select name="pageType" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                          <option value="Services">Services</option>
                          <option value="About Us">About Us</option>
                          <option value="FAQ">FAQ</option>
                          <option value="Patient Education">Education</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tone">Tone</Label>
                        <Input id="tone" name="tone" placeholder="Empathetic, Professional" />
                      </div>
                    </div>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                      {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Generate Content
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="blog" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Blog Post Generator</CardTitle>
                  <CardDescription>Create educational blog posts to drive traffic.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleGenerateBlog} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="topic">Topic</Label>
                      <Input id="topic" name="topic" placeholder="e.g., Benefits of chiropractic for pregnant women" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="keywords">SEO Keywords (comma separated)</Label>
                      <Input id="keywords" name="keywords" placeholder="prenatal chiropractic, back pain relief" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tone">Tone</Label>
                      <select name="tone" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="professional">Professional</option>
                        <option value="friendly">Friendly</option>
                        <option value="authoritative">Authoritative</option>
                        <option value="empathetic">Empathetic</option>
                      </select>
                    </div>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                      {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Generate Blog Post
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="intake" className="mt-0">
               <Card>
                <CardHeader>
                  <CardTitle>Intake Form Summarizer</CardTitle>
                  <CardDescription>Paste raw intake text to get a structured summary.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-center py-10">
                  <ClipboardList className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">Paste your patient's intake form content to extract red flags, chief complaints, and symptoms instantly.</p>
                  <Button variant="outline">Coming Soon for Growth Plan</Button>
                </CardContent>
              </Card>
            </TabsContent>

             <TabsContent value="seo" className="mt-0">
               <Card>
                <CardHeader>
                  <CardTitle>Local SEO Assistant</CardTitle>
                  <CardDescription>Optimize your Google Business Profile posts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-center py-10">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">Automatically generate localized metadata and GBP update posts based on your clinic's specific keywords.</p>
                  <Button variant="outline">Coming Soon for Pro Plan</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </div>

          <div>
            <Card className="h-full min-h-[400px]">
              <CardHeader className="border-b bg-muted/50">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">AI Generation Result</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {!result ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50 pt-20">
                    <Sparkles className="h-12 w-12 mb-4" />
                    <p>Generated content will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg mb-2">{result.suggestedHeadline || result.title}</h3>
                      <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                        {Array.isArray(result.content) ? result.content.join('\n\n') : result.content}
                      </div>
                    </div>
                    {result.summary && (
                      <div className="p-4 bg-secondary/50 rounded-lg">
                        <p className="text-xs font-bold uppercase mb-2">Summary</p>
                        <p className="text-sm">{result.summary}</p>
                      </div>
                    )}
                    <div className="flex gap-4 pt-4 border-t">
                      <Button variant="outline" size="sm" onClick={() => {
                        navigator.clipboard.writeText(Array.isArray(result.content) ? result.content.join('\n\n') : result.content)
                      }}>Copy Content</Button>
                      <Button size="sm" className="bg-primary">Use in Website</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </div>
  )
}
