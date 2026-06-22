
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Search, ClipboardList, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"

const leads = [
  { id: "1", name: "John Doe", email: "john@example.com", date: "2 hours ago", status: "New", source: "Website Contact Form" },
  { id: "2", name: "Alice Smith", email: "alice.s@provider.net", date: "5 hours ago", status: "Summarized", source: "New Patient Intake" },
  { id: "3", name: "Robert Jones", email: "rjones@gmail.com", date: "1 day ago", status: "Contacted", source: "Website Contact Form" },
  { id: "4", name: "Sarah Wilson", email: "sarah.wilson@me.com", date: "2 days ago", status: "Converted", source: "New Patient Intake" },
]

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary mb-2">Leads & Forms</h1>
          <p className="text-muted-foreground">Review incoming patient inquiries and intake forms.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <ClipboardList className="mr-2 h-4 w-4" /> All Intake Forms
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search leads by name or email..." className="pl-10" />
        </div>
        <Button variant="outline">Filters</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Track new patient opportunities and form completions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Received</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                  <TableCell className="text-xs uppercase font-bold tracking-wider opacity-60">{lead.source}</TableCell>
                  <TableCell>
                    <Badge variant={lead.status === "New" ? "default" : "secondary"}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{lead.date}</TableCell>
                  <TableCell className="text-right flex gap-2 justify-end">
                    {lead.status === "New" && lead.source.includes("Intake") && (
                      <Button size="sm" className="bg-accent h-8 text-xs">
                        <Sparkles className="mr-1 h-3 w-3" /> Summarize
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="h-8">Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
