"use client";

import { Filter, Download, ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { recentTransactions } from "../../constants/dashboard";

const statusColors: Record<string, { text: string }> = {
  Failed: { text: "#F73541" },
  Completed: { text: "#00413D" },
  Pending: { text: "#F2B007" },
};

function SortableHeader({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1">
      {children}
      <ArrowUpDown className="h-3 w-3 shrink-0 opacity-70" />
    </span>
  );
}

export function RecentTransactions() {
  return (
    <Card className="w-full min-w-0 overflow-hidden border border-gray-200 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="font-(--font-urbanist) text-base font-bold text-zinc-900">
          Recent Transactions
        </CardTitle>
        <div className="flex items-center gap-2">
          <select className="rounded-lg  border-1 border-gray-200 bg-white text-[#00413D]   px-3 py-2 font-[urbanist] text-sm font-semibold ">
            <option>This Month</option>
          </select>
          <Button
            size="icon"
            className="rounded-lg  border-1 border-gray-200 bg-white text-[#00413D]   px-3 py-2 font-[urbanist] text-sm font-semibold "
            title="Filter"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#00413D]" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="w-full min-w-0 overflow-hidden">
        <div className="w-full overflow-x-auto">
          <Table className="w-full min-w-[600px]">
            <TableHeader className="[&_tr]:border-b-0">
              <TableRow className="border-0 bg-[#E5E9EA] hover:bg-[#E5E9EA]">
                <TableHead className="h-10 border-0 px-3 font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                  <SortableHeader>Transaction Name</SortableHeader>
                </TableHead>
                <TableHead className="h-10 border-0 px-3 font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                  <SortableHeader>Date & Time</SortableHeader>
                </TableHead>
                <TableHead className="h-10 border-0 px-3 font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                  <SortableHeader>Amount</SortableHeader>
                </TableHead>
                <TableHead className="h-10 border-0 px-3 font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                  <SortableHeader>Note</SortableHeader>
                </TableHead>
                <TableHead className="h-10 border-0 px-3 text-right font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                  <SortableHeader>Status</SortableHeader>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTransactions.map(({ title, description, date, time, amount, note, status }) => {
                const colors = statusColors[status];
                return (
                  <TableRow
                    key={`${title}-${amount}`}
                    className="border-b border-zinc-100 bg-white transition-colors hover:bg-gray-100"
                  >
                    <TableCell className="whitespace-normal  border-zinc-100 py-3 pr-4 pl-3 align-top ">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-(--font-urbanist) text-[10px] font-semibold leading-[130%] text-black">
                          {title}
                        </span>
                        <span className="font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-[#535353]">
                          {description}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-normal  border-zinc-100 py-3 pr-4 pl-3 align-top ">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-(--font-urbanist) text-[10px] font-semibold leading-[130%] text-black">
                          {date}
                        </span>
                        <span className="font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-black">
                          {time}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className=" border-zinc-100 py-3 pr-4 pl-3 font-(--font-urbanist) text-[10px] font-semibold leading-[130%] text-black">
                      £{amount.toFixed(2)}
                    </TableCell>
                    <TableCell className="whitespace-normal  border-zinc-100 py-3 pr-4 pl-3 font-(--font-urbanist) text-[10px] font-normal leading-[130%] text-black">
                      {note || "-"}
                    </TableCell>
                    <TableCell className="py-3 pl-3 pr-3 text-right">
                      <span
                        className="inline-flex h-[17px] min-w-[38px] items-center justify-center rounded-[4px] bg-white font-(--font-urbanist) text-[10px] font-normal leading-[130%]"
                        style={{
                          color: colors.text,
                          border: "1px solid #E5E9EA",
                          padding: "2px 6px",
                        }}
                      >
                        {status}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
