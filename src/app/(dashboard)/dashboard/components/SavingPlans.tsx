"use client";

import { MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { savingPlans } from "../../constants/dashboard";

export function SavingPlans() {
  const totalSavings = 84500;

  return (
    <Card className="overflow-hidden rounded-2xl border border-[#E5E9EA] px-4 py-4 shadow-none border-1">
      <CardHeader className="flex flex-row items-center justify-between pb-2 p-0">
        <CardTitle className="font-(--font-urbanist) text-base font-bold text-zinc-900">
          Saving Plans
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="font-(--font-urbanist) text-[10px]  text-[#0F473E] hover:bg-transparent hover:text-[#0F473E]"
        >
          + Add Plan
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="mb-4">
          <p className="font-(--font-urbanist) text-[10px]  leading-[130%] text-zinc-900">
            Total Savings
          </p>
          <p className="font-(--font-urbanist) text-xl font-medium leading-tight text-[#0F473E]">
            £{totalSavings.toLocaleString("en-GB")}
          </p>
        </div>
        <div className="space-y-4">
          {savingPlans.map(({ name, amount, target, icon: Icon }) => {
            const percentage = Math.round((amount / target) * 100);
            return (
              <div
                key={name}
                className="flex flex-col gap-2 rounded-2xl border border-[#E5E9EA] bg-white p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0EDDA]">
                    <Icon className="h-4 w-4 text-[#00413D]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-(--font-urbanist) text-xs font-medium leading-[130%] text-black">
                      {name}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 -mr-1 hover:bg-zinc-100"
                  >
                    <MoreVertical className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
                <Progress
                  value={Math.min(percentage, 100)}
                  className="h-2 bg-[#BBF49C] [&_[data-slot=progress-indicator]]:bg-[#00413D]"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="font-(--font-urbanist) text-[10px] font-semibold leading-[130%] text-black">
                      £{amount.toLocaleString("en-GB")}
                    </span>
                    <span className="font-(--font-urbanist) text-[10px] font-semibold leading-[130%] text-[#535353]">
                      {percentage}%
                    </span>
                  </div>
                  <span className="font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-black">
                    Target: £{target.toLocaleString("en-GB")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
