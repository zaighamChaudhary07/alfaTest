"use client";

import { useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CurrencySelect, type CurrencyCode } from "./CurrencySelect";

export function CurrencyConverter() {
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>("GBP");
  const [toCurrency, setToCurrency] = useState<CurrencyCode>("EUR");

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <Card className="flex h-[300px] w-full max-w-[283px] min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border border-[#E5E9EA] bg-white p-4 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between p-0">
        <CardTitle className="m-0 font-(--font-urbanist) text-base font-bold leading-[120%] text-zinc-900">
          CC
        </CardTitle>
        <span className="font-(--font-urbanist) text-sm font-normal leading-[22px] text-[#535353]">
          2 min ago
        </span>
      </CardHeader>
      <CardContent className="m-0 flex flex-col gap-2 p-0">
        <div>
          <label className="mb-2 block font-(--font-urbanist) text-sm font-normal leading-[22px] text-zinc-900">
            Amount
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
            <input
              type="text"
              defaultValue="£1,000"
              className="min-w-0 flex-1 bg-transparent font-(--font-urbanist) text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
            />
            <CurrencySelect value={fromCurrency} onChange={setFromCurrency} />
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            type="button"
            size="icon"
            className="h-9 w-9 shrink-0 rounded-full bg-[#00413D] text-white hover:bg-[#00413D]/90"
            aria-label="Swap currencies"
            onClick={handleSwap}
          >
            <ArrowDownUp className="h-4 w-4" />
          </Button>
        </div>

        <div>
          <label className="mb-2 block font-(--font-urbanist) text-sm font-normal leading-[22px] text-zinc-900">
            Converted to
          </label>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
            <input
              type="text"
              defaultValue="€920.50"
              className="min-w-0 flex-1 bg-transparent font-(--font-urbanist) text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
            />
            <CurrencySelect value={toCurrency} onChange={setToCurrency} />
          </div>
        </div>

        <Button
          className="h-8 w-full gap-1 rounded-lg bg-[#00413D] py-2 pl-2.5 pr-2.5 font-(--font-urbanist) text-sm font-medium text-white hover:bg-[#00413D]/90 sm:max-w-[251px]"
        >
          <ArrowDownUp className="h-4 w-4 shrink-0" />
          Exchange Now
        </Button>
      </CardContent>
    </Card>
  );
}
