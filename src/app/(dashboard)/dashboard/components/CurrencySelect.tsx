"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { useOnClickOutside } from "@/hooks/use-on-click-outside";

const CURRENCIES = [
  { code: "GBP", countryCode: "gb", symbol: "£" },
  { code: "EUR", countryCode: "eu", symbol: "€" },
  { code: "USD", countryCode: "us", symbol: "$" },
  { code: "JPY", countryCode: "jp", symbol: "¥" },
  { code: "CHF", countryCode: "ch", symbol: "Fr" },
  { code: "CAD", countryCode: "ca", symbol: "C$" },
  { code: "AUD", countryCode: "au", symbol: "A$" },
  { code: "INR", countryCode: "in", symbol: "₹" },
] as const;

function FlagImage({ countryCode }: { countryCode: string }) {
  return (
    <Image
      src={`https://flagcdn.com/w40/${countryCode}.png`}
      alt=""
      width={24}
      height={18}
      className="h-[18px] w-8 shrink-0 rounded-sm object-cover"
      unoptimized
    />
  );
}

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

interface CurrencySelectProps {
  value: CurrencyCode;
  onChange?: (code: CurrencyCode) => void;
  className?: string;
}

export function CurrencySelect({ value, onChange, className = "" }: CurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOnClickOutside(ref, () => setOpen(false));

  const selected = CURRENCIES.find((c) => c.code === value) ?? CURRENCIES[0];

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex shrink-0 items-center gap-1.5 font-(--font-urbanist) text-sm font-medium text-zinc-900 outline-none hover:opacity-80"
      >
        <FlagImage countryCode={selected.countryCode} />
        <span>{selected.code}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 max-h-48 min-w-[100px] overflow-auto rounded-lg border border-zinc-200 bg-white py-1 shadow-md">
          {CURRENCIES.map((currency) => (
            <button
              key={currency.code}
              type="button"
              onClick={() => {
                onChange?.(currency.code);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left font-(--font-urbanist) text-sm text-black hover:bg-zinc-50 ${
                value === currency.code ? "bg-zinc-50 font-medium" : ""
              }`}
            >
              <FlagImage countryCode={currency.countryCode} />
              <span>{currency.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
