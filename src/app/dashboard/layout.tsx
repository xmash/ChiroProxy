
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { UserNav } from "@/components/dashboard/user-nav"
import { TenantSwitcher } from "@/components/dashboard/tenant-switcher"
import { Separator } from "@/components/ui/separator"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b bg-card">
          <div className="flex items-center gap-4">
            <TenantSwitcher />
            <Separator orientation="vertical" className="h-6" />
            <div className="text-sm font-medium text-muted-foreground hidden md:block">
              Clinic Admin Portal
            </div>
          </div>
          <UserNav />
        </header>
        <main className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
