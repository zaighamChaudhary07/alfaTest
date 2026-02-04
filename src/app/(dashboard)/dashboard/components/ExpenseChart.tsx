"use client";

import { Label, LabelProps, Pie, PieChart } from "recharts";

const expenseCategories = [
  { label: "Rent & Living", percentage: 60, amount: 2100, color: "#0A4C40" },
  { label: "Investment", percentage: 15, amount: 525, color: "#99E27A" },
  { label: "Education", percentage: 12, amount: 420, color: "#E0EDDA" },
  { label: "Food & Drink", percentage: 8, amount: 280, color: "#F2F2F2" },
];

const chartData = expenseCategories.map(({ label, percentage, color }) => ({
  name: label,
  value: percentage,
  fill: color,
}));

const LIGHT_BG_COLORS = ["#E0EDDA", "#F2F2F2", "#E5E9EA", "#e5e5e5"];

function isLightBg(color: string) {
  return LIGHT_BG_COLORS.some((c) => color.toLowerCase() === c.toLowerCase());
}

export function ExpenseChart() {
  const total = 3500;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="mx-auto h-40 w-40 shrink-0">
        <PieChart width={160} height={160}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            stroke="white"
            strokeWidth={4}
            paddingAngle={0}
          >
            <Label
              content={(props: LabelProps) => {
                const viewBox = props.viewBox;
                if (viewBox && typeof viewBox === "object" && "cx" in viewBox && "cy" in viewBox) {
                  const cx = Number(viewBox.cx);
                  const cy = Number(viewBox.cy);
                  return (
                    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan x={cx} y={cy - 6} className="fill-zinc-600 text-xs font-normal">
                        Total Expense
                      </tspan>
                      <tspan x={cx} y={cy + 14} className="fill-[#0F473E] text-lg font-bold">
                        £{total.toLocaleString("en-GB")}
                      </tspan>
                    </text>
                  );
                }
                return null;
              }}
            />
          </Pie>
        </PieChart>
      </div>
      <div className="flex w-full flex-col gap-2">
        {expenseCategories.map(({ label, percentage, amount, color }) => (
          <div key={label} className="flex items-center gap-3">
            <div
              className="flex h-6 min-w-[32pxpx] shrink-0 items-center justify-center rounded-md px-2 py-0.5"
              style={{ backgroundColor: color }}
            >
              <span
                className={`text-[10px] font-semibold ${
                  isLightBg(color) ? "text-zinc-900" : "text-white"
                }`}
              >
                {percentage}%
              </span>
            </div>
            <span className="flex-1 font-(--font-urbanist) text-xs font-normal leading-[130%] text-zinc-600">
              {label}
            </span>
            <span className="font-(--font-urbanist) text-xs font-normal leading-[130%] text-zinc-900">
              £{amount.toLocaleString("en-GB")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
