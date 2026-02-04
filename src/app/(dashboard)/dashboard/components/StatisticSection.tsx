"use client";

import { ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExpenseChart } from "./ExpenseChart";
import { IncomeChart } from "./IncomeChart";

export function StatisticSection() {
  return (
    <Card className="flex w-full h-[400px] min-w-0 flex-col  py-0 rounded-2xl border border-zinc-200 px-0 shadow-none border-1">
      <CardHeader className="flex flex-row items-center justify-between gap-0 pb-0">
        <CardTitle className="font-(--font-urbanist) text-base leading-[120%] text-zinc-900">
          Statistic
        </CardTitle>
        <button className="flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-50">
          This Month
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </CardHeader>
      <CardContent className="flex flex-col gap-0 pt-3">
        <Tabs defaultValue="expense" className="w-full px-4">
          <TabsList className="-mx-6 mt-0 flex h-auto w-[calc(100%+3rem)] gap-1 rounded-none border-0 bg-transparent p-0">
            <TabsTrigger
              value="income"
              className="flex h-7 flex-1 items-center justify-center rounded-none border-b border-[#E5E9EA] pt-0.5 pb-2.5 text-center text-xs font-medium text-zinc-500 data-[state=active]:border-b-[3px] data-[state=active]:border-[#BBF49C] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#0F473E] data-[state=active]:shadow-none"
            >
              Income (£4,800)
            </TabsTrigger>
            <TabsTrigger
              value="expense"
              className="flex h-7 flex-1 items-center justify-center rounded-none border-b border-[#E5E9EA] pt-0.5 pb-2.5 text-center text-xs font-medium text-zinc-500 data-[state=active]:border-b-[3px] data-[state=active]:border-[#BBF49C] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[#0F473E] data-[state=active]:shadow-none"
            >
              Expense (£3,500)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="income" className="mt-3">
            <IncomeChart />
          </TabsContent>

          <TabsContent value="expense" className="mt-3">
            <ExpenseChart />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
