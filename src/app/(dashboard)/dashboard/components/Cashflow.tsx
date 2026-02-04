"use client";

import { ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CashflowChart, chartConfig } from "./CashflowChart";

export function Cashflow() {
  return (
    <Card className="flex min-h-[347px] w-full min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-[#E5E9EA] bg-white p-4 shadow-none">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 p-0">
        <div className="w-full">
          <CardTitle className="font-(--font-urbanist) w-full text-xl font-bold text-zinc-900">
            <div className="flex w-full items-center justify-between gap-2">
              Cashflow
              <button className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-(--font-urbanist) text-sm font-medium text-zinc-900">
                This Year
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <p className="mt-1 font-(--font-urbanist) text-xs font-normal text-zinc-500">
                  Total Balance
                </p>
                <p className="font-(--font-urbanist) text-[28px] font-bold leading-tight text-zinc-900">
                  £562,000
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div
                    className="h-3 w-4 shrink-0 rounded"
                    style={{ backgroundColor: chartConfig.income.color }}
                  />
                  <span className="font-(--font-urbanist) text-xs font-normal text-zinc-900">
                    Income
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className="h-3 w-4 shrink-0 rounded"
                    style={{ backgroundColor: chartConfig.expense.color }}
                  />
                  <span className="font-(--font-urbanist) text-xs font-normal text-zinc-900">
                    Expense
                  </span>
                </div>
              </div>
            </div>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="mt-4 min-h-0 flex-1 p-0">
        <CashflowChart />
      </CardContent>
    </Card>
  );
}
