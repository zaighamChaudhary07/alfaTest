"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cashflowChartData } from "../../constants/dashboard";

export const chartConfig = {
  income: { label: "Income", color: "#0F473E" },
  expense: { label: "Expense", color: "#BBF49C" },
};

function CashflowTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: (typeof cashflowChartData)[0] }>;
}) {
  if (!active || !payload?.length) return null;

  const data = payload[0]?.payload as (typeof cashflowChartData)[0] | undefined;
  if (!data) return null;

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2.5 shadow-md">
      <p className="mb-2 font-(--font-urbanist) text-sm font-medium text-zinc-900">
        {data.monthFull} {data.year}
      </p>
      <div className="flex flex-col gap-1">
        <p className="font-(--font-urbanist) text-xs text-zinc-900">
          Income <span className="font-semibold">£{Math.abs(data.income).toLocaleString("en-GB")}</span>
        </p>
        <p className="font-(--font-urbanist) text-xs text-zinc-900">
          Expense <span className="font-semibold">£{Math.abs(data.expense).toLocaleString("en-GB")}</span>
        </p>
      </div>
    </div>
  );
}

export function CashflowChart() {
  return (
    <div className="h-full w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={cashflowChartData}
          margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          barSize={20}
          barGap={-20}
          barCategoryGap="15%"
        >
          <CartesianGrid
            strokeDasharray="0"
            vertical={false}
            stroke="#E5E9EA"
          />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{
              fill: "#71717a",
              fontSize: 12,
              fontFamily: "var(--font-urbanist), sans-serif",
            }}
          />
          <YAxis
            domain={[-8000, 8000]}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => {
              if (v >= 1000) return `${v / 1000}K`;
              if (v <= -1000) return `-${Math.abs(v) / 1000}K`;
              return String(v);
            }}
            tick={{
              fill: "#71717a",
              fontSize: 12,
              fontFamily: "var(--font-urbanist), sans-serif",
            }}
          />
          <Tooltip content={<CashflowTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
          <Bar
            dataKey="income"
            fill={chartConfig.income.color}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="expense"
            fill={chartConfig.expense.color}
            radius={[0, 0, 4, 4]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
