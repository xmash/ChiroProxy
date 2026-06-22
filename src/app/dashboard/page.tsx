
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Calendar, 
  Sparkles, 
  TrendingUp, 
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  Cell
} from "recharts"

const data = [
  { name: "Mon", total: 12 },
  { name: "Tue", total: 18 },
  { name: "Wed", total: 24 },
  { name: "Thu", total: 14 },
  { name: "Fri", total: 22 },
  { name: "Sat", total: 8 },
  { name: "Sun", total: 4 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-primary mb-2">Welcome back, Dr. Miller</h1>
        <p className="text-muted-foreground">Here's what's happening at Main Street Clinic today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total New Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">Scheduled for today</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Content Score</CardTitle>
            <Sparkles className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88/100</div>
            <p className="text-xs text-muted-foreground">SEO optimization good</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2%</div>
            <p className="text-xs text-muted-foreground">+0.5% from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Website Visitors</CardTitle>
            <CardDescription>Patient traffic for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`} 
                  />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar 
                    dataKey="total" 
                    fill="currentColor" 
                    radius={[4, 4, 0, 0]} 
                    className="fill-primary" 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Onboarding Checklist</CardTitle>
            <CardDescription>Steps to launch your site.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "Choose your template", completed: true },
                { label: "Upload clinic logo & colors", completed: true },
                { label: "Add service descriptions", completed: false },
                { label: "Connect custom domain", completed: false },
                { label: "Set up booking integration", completed: false },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  {step.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-muted-foreground shrink-0" />
                  )}
                  <span className={step.completed ? "text-muted-foreground line-through text-sm" : "text-sm font-medium"}>
                    {step.label}
                  </span>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4 text-xs h-8">
                Continue Setup <ArrowRight className="ml-2 h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-sm border-l-4 border-l-accent">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">AI Content Tasks</CardTitle>
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-secondary/30 rounded-lg text-sm">
                <p className="font-bold mb-1">Weekly Blog Post</p>
                <p className="text-muted-foreground text-xs mb-3">Topic: Benefits of Chiropractic for Headaches</p>
                <Button size="sm" className="h-7 text-xs bg-accent hover:bg-accent/90">Generate Post</Button>
              </div>
              <div className="p-3 bg-secondary/30 rounded-lg text-sm">
                <p className="font-bold mb-1">Local SEO Update</p>
                <p className="text-muted-foreground text-xs mb-3">Suggested keywords for "Denver Chiropractic"</p>
                <Button variant="outline" size="sm" className="h-7 text-xs">Review Keywords</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Recent Form Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "John Doe", time: "2h ago", status: "New" },
                { name: "Alice Smith", time: "5h ago", status: "Summarized" },
                { name: "Robert Jones", time: "1d ago", status: "Reviewed" },
              ].map((sub, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-bold">{sub.name}</p>
                    <p className="text-muted-foreground text-xs">{sub.time}</p>
                  </div>
                  <Badge variant={sub.status === "New" ? "default" : "secondary"}>
                    {sub.status}
                  </Badge>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs text-primary hover:bg-primary/5">View All Leads</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-lg">Need Support?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm opacity-80 mb-6">Our clinic specialists are here to help you optimize your patient acquisition flow.</p>
            <Button className="w-full bg-white text-primary hover:bg-white/90">
              Chat with an Expert
            </Button>
            <div className="mt-6 flex items-center gap-2 text-xs opacity-60">
              <AlertCircle className="h-3 w-3" />
              <span>Available 9AM - 5PM MST</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
