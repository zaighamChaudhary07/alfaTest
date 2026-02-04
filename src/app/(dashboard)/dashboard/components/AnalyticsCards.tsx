"use client";

import Image from "next/image";
import { TrendingUp, TrendingDown, MoreVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { coinin, coinout, wallet } from "@/assets"; 


export function AnalyticsCards() {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-[28px] sm:grid-cols-2 xl:grid-cols-3">
      {/* Total Income */}
      <Card className="min-h-[174px] min-w-0 w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-none border-1">
        <CardContent className="flex min-h-[174px] flex-col gap-7 p-4">
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-[#F0F8EE]">
              <Image src={coinin} alt="Income" className="h-9 w-9" width={36} height={36} />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 -mr-2 -mt-2 shrink-0 rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-600"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-3">
          <div className="flex min-w-[52px] max-w-fit h-[12px] px-[4.50px] py-[2.50px] items-center gap-1 text-[8px] font-medium text-[#00413D] bg-[#BBF49C] rounded-full">
                <TrendingUp className="h-3.5 w-2.5 text-[#00413D]" />
                + 1.78 %
              </div>
            <p className="text-2xl font-bold text-zinc-900">£78,000</p>   
              <span className="font-(--font-urbanist) text-xs leading-[130%] text-black">Total Income</span>
          </div>
        </CardContent>
      </Card>

      {/* Total Expense */}
      <Card className="min-h-[174px] min-w-0 w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-none border-1">
        <CardContent className="flex min-h-[174px] flex-col gap-7 p-4">
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-[#F0F8EE]">
              <Image src={coinout} alt="Expense" className="h-9 w-9" width={36} height={36} />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 -mr-2 -mt-2 shrink-0 rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-600"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-3">
          <div className="flex min-w-[52px] max-w-fit h-[12px] px-[4.50px] py-[2.50px] items-center gap-1 text-[8px] font-medium text-red-600 bg-[#FDCED1] rounded-full">
                <TrendingDown className="h-3.5 w-2.5" />
                - 1.78 %
              </div>
            <p className="text-2xl font-bold text-zinc-900">£43,000</p>
              <span className="font-(--font-urbanist) text-xs  leading-[130%] text-black">Total Expense</span>
          </div>
        </CardContent>
      </Card>

      {/* Total Savings */}
      <Card className="min-h-[174px] min-w-0 w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-none border-1">
        <CardContent className="flex min-h-[174px] flex-col gap-7 p-4">
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-[#F0F8EE]">
              <Image src={wallet} alt="Savings" className="h-9 w-9" width={36} height={36} />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 -mr-2 -mt-2 shrink-0 rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-600"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-3">
          <div className="flex min-w-[52px] max-w-fit h-[12px] px-[4.50px] py-[2.50px] items-center gap-1 text-[8px] font-medium text-[#00413D] bg-[#BBF49C] rounded-full">
                <TrendingUp className="h-3.5 w-2.5 text-[#00413D]" />
                +1.24 %
              </div>
            <p className="text-2xl font-bold text-zinc-900">£56,000</p>
              <span className="font-(--font-urbanist) text-xs  leading-[130%] text-black">Total Savings</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
