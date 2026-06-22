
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
import { Calendar, Filter, Download, Plus } from "lucide-react"

const appointments = [
  { id: "1", patient: "Michael Brown", type: "New Patient Adjustment", date: "June 24, 2024", time: "09:30 AM", status: "Confirmed" },
  { id: "2", patient: "Jane Cooper", type: "Routine Follow-up", date: "June 24, 2024", time: "10:15 AM", status: "Arrived" },
  { id: "3", patient: "Dianne Russell", type: "Spinal Decompression", date: "June 24, 2024", time: "11:00 AM", status: "Pending" },
  { id: "4", patient: "Robert Fox", type: "Consultation", date: "June 24, 2024", time: "01:30 PM", status: "Cancelled" },
  { id: "5", patient: "Cody Fisher", type: "Adjustment", date: "June 24, 2024", time: "02:15 PM", status: "Confirmed" },
]

export default function AppointmentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary mb-2">Appointments</h1>
          <p className="text-muted-foreground">Manage your daily schedule and patient visits.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> Book Appointment
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-primary" />
              <p className="text-sm font-medium text-muted-foreground uppercase">Today</p>
            </div>
            <div className="text-2xl font-bold">18</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Confirmed</Badge>
            </div>
            <div className="text-2xl font-bold">14</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Pending</Badge>
            </div>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Arrived</Badge>
            </div>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Schedule</CardTitle>
            <CardDescription>All appointments for Monday, June 24th.</CardDescription>
          </div>
          <Button variant="ghost" size="sm">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((apt) => (
                <TableRow key={apt.id}>
                  <TableCell className="font-medium">{apt.patient}</TableCell>
                  <TableCell>{apt.type}</TableCell>
                  <TableCell>{apt.time}</TableCell>
                  <TableCell>
                    <Badge variant={
                      apt.status === "Confirmed" ? "default" : 
                      apt.status === "Arrived" ? "secondary" : 
                      apt.status === "Cancelled" ? "destructive" : "outline"
                    }>
                      {apt.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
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
