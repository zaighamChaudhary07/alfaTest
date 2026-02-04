"use client";

import { Plus, ArrowRightLeft, ArrowUpRight, History } from "lucide-react";
import { Button } from "@/components/ui/button";

function Separator() {
  return (
    <div
      className="h-12 w-px shrink-0 border border-[#FFFFFF] bg-[#FFFFFF] opacity-100"
      aria-hidden
    />
  );
}

export function CardActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[6px] w-full h-[72px] bg-[#ECF4E9] rounded-2xl px-2 py-3">
      <Button
        variant="ghost"
        className="flex h-12 min-w-[55px] w-[55px] flex-col items-center justify-center gap-[6px] text-[#0F473E] hover:bg-[#F0F8EE]/80"
      >
        <Plus className="h-5 w-5 shrink-0" />
        <span className="font-(--font-urbanist) text-[10px] leading-[100%] text-[#0F473E]">
          Add Money
        </span>
      </Button>
      <Separator />
      <Button
        variant="ghost"
        className="flex h-12 min-w-[55px] w-[55px] flex-col items-center justify-center gap-[6px] text-[#0F473E] hover:bg-[#F0F8EE]/80"
      >
        <ArrowRightLeft className="h-5 w-5 shrink-0" />
        <span className="font-(--font-urbanist) text-[10px] leading-[100%] text-[#0F473E]">
          Transfer
        </span>
      </Button>
      <Separator />
      <Button
        variant="ghost"
        className="flex h-12 min-w-[55px] w-[55px] flex-col items-center justify-center gap-[6px] text-[#0F473E] hover:bg-[#F0F8EE]/80"
      >
        <ArrowUpRight className="h-5 w-5 shrink-0" />
        <span className="font-(--font-urbanist) text-[10px] leading-[100%] text-[#0F473E]">
          Request
        </span>
      </Button>
      <Separator />
      <Button
        variant="ghost"
        className="flex h-12 min-w-[55px] w-[55px] flex-col items-center justify-center gap-[6px] text-[#0F473E] hover:bg-[#F0F8EE]/80"
      >
        <History className="h-5 w-5 shrink-0" />
        <span className="font-(--font-urbanist) text-[10px] leading-[100%] text-[#0F473E]">
          History
        </span>
      </Button>
    </div>
  );
}
