import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/app/(dashboard)/layout/AppSidebar";
import { Header } from "@/app/(dashboard)/layout/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      className="h-svh overflow-hidden"
      style={
        {
          "--sidebar-width": "192px",
          "--sidebar": "#0F473E",
          "--sidebar-foreground": "white",
          "--sidebar-accent": "rgba(255,255,255,0.1)",
          "--sidebar-accent-foreground": "white",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset className="min-h-0 flex flex-col overflow-hidden w-full">
        <Header className="shrink-0" />
        <main className="flex-1 w-full min-h-0 overflow-x-hidden overflow-y-auto bg-white rounded-bl-3xl">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
