
"use client"

import * as React from "react"
import { 
  LayoutDashboard, 
  Globe, 
  Calendar, 
  Users, 
  Sparkles, 
  FileText, 
  BarChart3, 
  Settings, 
  CreditCard,
  MessageSquare,
  Search,
  ShieldCheck
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Websites",
    url: "/dashboard/sites",
    icon: Globe,
  },
  {
    title: "Appointments",
    url: "/dashboard/appointments",
    icon: Calendar,
  },
  {
    title: "Leads & Forms",
    url: "/dashboard/leads",
    icon: Users,
  },
  {
    title: "AI Assistant",
    url: "/dashboard/ai",
    icon: Sparkles,
  },
  {
    title: "Patient Education",
    url: "/dashboard/content",
    icon: FileText,
  },
  {
    title: "Local SEO",
    url: "/dashboard/seo",
    icon: Search,
  },
  {
    title: "Analytics",
    url: "/dashboard/analytics",
    icon: BarChart3,
  },
]

const settings = [
  {
    title: "Billing",
    url: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "Compliance",
    url: "/dashboard/compliance",
    icon: ShieldCheck,
  },
  {
    title: "Clinic Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2 px-2">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline font-bold text-primary group-data-[collapsible=icon]:hidden">
            ChiroProxy
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarMenu>
            {settings.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="bg-secondary/50 rounded-xl p-3 group-data-[collapsible=icon]:hidden">
          <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">Growth Plan</p>
          <p className="text-[10px] text-muted-foreground mb-2">Upgrade to Pro for AI intake features.</p>
          <Link href="/dashboard/billing" className="text-[10px] font-bold text-accent hover:underline">
            Upgrade Now
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
