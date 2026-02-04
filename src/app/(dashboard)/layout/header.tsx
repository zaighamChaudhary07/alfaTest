"use client";

import Image from "next/image";
import { Bell, Search, MessageSquare } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import userImage from "@/assets/user.jpg";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title?: string;
  userName?: string;
  userAvatar?: string;
  className?: string;
}

export function Header({
  title = "Dashboard",
  userName = "Andrew Forbist",
  userAvatar,
  className,
}: HeaderProps) {
  return (
    <header
      className={cn(
        "flex justify-between h-16 items-center border-zinc-200/80 bg-white px-4 sm:px-7 rounded-tl-3xl pt-6 pb-3",
        className
      )}
    >
      {/* Sidebar trigger (mobile) + Title */}
      <div className="flex min-w-0 shrink-0 items-center gap-3">
        <SidebarTrigger className="md:hidden -ml-2 text-[#0F473E] hover:bg-zinc-100 hover:text-[#0F473E]" />
        <h1 className="truncate text-[22px] font-bold text-[#0F473E]">{title}</h1>
      </div>

     

      {/* Search, Messages, Notifications, User - right */}
      <div className="flex min-w-0 flex-1 justify-end items-center gap-3 sm:gap-5">
        {/* Search - hidden on small mobile */}
        <div className="relative hidden min-h-10  items-center justify-center max-w-md sm:flex">
          <div className="relative flex h-10 w-full max-w-[283px] items-center">
            <input
              type="search"
              placeholder="Search placeholder"
              className="h-[38px] w-full rounded-full border-0 bg-[#e0e0e0] py-2.5 pl-4 pr-10 text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0F473E]/20"
            />
            <div className="pointer-events-none absolute right-3 flex h-full items-center">
              <Search className="h-[18px] w-[18px] text-zinc-600" />
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
       <Button
          variant="ghost"
          size="icon"
          className="h-[38px] w-[38px] p-[10px] rounded-full bg-[#f1f8e9] text-zinc-600 hover:bg-[#f1f8e9]/80 hover:text-zinc-900"
        >
          <MessageSquare className="h-[18px] w-[18px]" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-[38px] w-[38px] p-[10px] rounded-full bg-[#f1f8e9] text-zinc-600 hover:bg-[#f1f8e9]/80 hover:text-zinc-900"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-red-500" />
        </Button>
        </div>
        <div className="flex items-center gap-3 pl-2">
          <span className="hidden text-sm font-medium text-[#0F473E] sm:inline">
            {userName}
          </span>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-200 text-sm font-medium text-zinc-600 ring-2 ring-white">
            <Image
              src={userAvatar ?? userImage}
              alt={userName}
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
