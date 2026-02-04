"use client";

import { MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function DailyLimit() {
  const spent = 2500;
  const limit = 20000;
  const percentage = (spent / limit) * 100;

  return (
    <Card className="flex min-h-[107px] w-full min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border border-[#E5E9EA] shadow-none p-4">
      <CardHeader className="flex flex-row items-center justify-between p-0">
        <CardTitle className="font-(--font-urbanist) text-base font-bold leading-[120%] text-zinc-900">
          Daily Limit
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 -mt-1 shrink-0 hover:bg-zinc-100">
            <MoreVertical className="h-4 w-4 text-zinc-500" />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 p-0">
        <div className="flex  gap-1 items-center">
          <span className="font-(--font-urbanist) text-xs font-semibold leading-[130%] text-zinc-900">
            £{spent.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
          </span>
          <span className="font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-black">
          Spent of £
            {limit.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
          </span>
        </div>
        <Progress
          value={Math.min(percentage, 100)}
          className="h-2 bg-[#BBF49C] [&_[data-slot=progress-indicator]]:bg-[#00413D]"
        />
      </CardContent>
    </Card>
  );
}
