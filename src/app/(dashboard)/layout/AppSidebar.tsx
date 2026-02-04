"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  ArrowRightLeft,
  CreditCard,
  FileText,
  PiggyBank,
  CalendarCheck,
  Calendar,
  Wallet,
  HelpCircle,
  Banknote,
  ChevronDown,
} from "lucide-react";
import { logo, lock, lockside } from "@/assets";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

const mainNavItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    title: "Transfer",
    icon: ArrowRightLeft,
    children: [
      { title: "Add Money", href: "/dashboard/add-money" },
      { title: "Transfer", href: "/dashboard/transfer" },
      { title: "Request", href: "/dashboard/request" },
      { title: "History", href: "/dashboard/history" },
    ],
  },
  { title: "Cards", href: "/dashboard/cards", icon: CreditCard },
  { title: "Invoices", href: "/dashboard/invoices", icon: FileText },
  { title: "Saving Plans", href: "/dashboard/saving-plans", icon: PiggyBank },
  { title: "Schedules", href: "/dashboard/schedules", icon: CalendarCheck },
  { title: "Calendar", href: "/dashboard/calendar", icon: Calendar },
  { title: "Withdrawals", href: "/dashboard/withdrawals", icon: Wallet },
  { title: "Help & Support", href: "/dashboard/help", icon: HelpCircle },
  { title: "Deposits", href: "/dashboard/deposits", icon: Banknote },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [transferOpen, setTransferOpen] = React.useState(true);

  return (
    <Sidebar
      side="left"
      collapsible="offcanvas"
      className="border-0 bg-[#0F473E] text-white px-4 py-4 "
    >
      <SidebarHeader className="flex h-16 shrink-0 items-center gap-2 p-0">
        <Image
          src={logo}
          alt="Alfa"
          className="h-8 w-auto object-contain"
          priority
        />
      </SidebarHeader>

      <SidebarContent className="min-h-0 flex-1 overflow-hidden px-0 py-0">
        <ScrollArea
          className="min-h-0 flex-1  w-[180px]"
          scrollHideDelay={100}
          type="scroll"
        >
          <SidebarGroup className="p-0">
            <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {mainNavItems.map((item) => {
                if ("children" in item) {
                  const Icon = item.icon;
                  return (
                    <Collapsible
                      key={item.title}
                      open={transferOpen}
                      onOpenChange={setTransferOpen}
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            size="lg"
                            className="w-[160px] h-10 rounded-[24px] gap-3 pt-2 pr-4 pb-2 pl-4 font-(--font-urbanist) font-semibold text-sm leading-[100%] text-center text-white/95 hover:bg-white/10 hover:text-white"
                          >
                            <Icon className="h-5 w-5" />
                            <span>{item.title}</span>
                            <ChevronDown
                              className={cn(
                                "ml-auto h-4 w-4 transition-transform",
                                transferOpen && "rotate-180"
                              )}
                            />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub className="ml-4 mt-1 space-y-0.5 border-l border-white/20 pl-3 pr-0 py-0.5">
                            {item.children?.map((child) => (
                              <SidebarMenuSubItem key={child.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={pathname === child.href}
                                  className={cn(
                                    "rounded-md px-2 py-1.5 font-(--font-urbanist) font-semibold text-sm leading-[100%] text-white/80 hover:bg-white/5 hover:text-white",
                                    pathname === child.href && "font-semibold text-white"
                                  )}
                                >
                                  <Link href={child.href}>{child.title}</Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      size="lg"
                      className={cn(
                        "w-[160px] h-10 rounded-[24px] gap-3 pt-2 pr-4 pb-2 pl-4",
                        isActive
                          ? "!bg-[#BBF49C] !text-[#000000] hover:!bg-[#BBF49C] hover:!text-[#000000] [&_svg]:!text-[#000000]"
                          : "text-white/95 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <Link href={item.href}>
                        <Icon className="h-5 w-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="shrink-0 rounded-2xl p-0 py-4 w-[160] h-[212px]">
        <Card className="border-0 bg-[#A0C8C8] shadow-none">
          <CardContent className="flex flex-col items-start gap-3 p-4 relative">
            <Image src={lock} alt="Lock" className="h-8 w-8" />
            <Image
              src={lockside}
              alt="Lockside"
              className="h-12 w-12 text-white absolute top-0 -right-0.5"
            />
            <p className="font-(--font-urbanist) text-xs font-normal leading-[130%] text-[#00413D]">
              Gain full access to your finances with detailed analytics and
              graphs.
            </p>
            <Button
              className="w-full rounded-lg bg-[#BBF49C] font-(--font-urbanist) font-semibold text-sm leading-[100%] text-center text-[#000000] hover:bg-[#BBF49C]/90 hover:text-[#000000] shadow-none"
              size="sm"
            >
              Get Pro
            </Button>
          </CardContent>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
}
