"use client";

import dynamic from "next/dynamic";

export const StatisticSection = dynamic(
  () => import("./StatisticSection").then((mod) => ({ default: mod.StatisticSection })),
  { ssr: false }
);