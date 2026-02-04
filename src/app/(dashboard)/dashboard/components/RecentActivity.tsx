"use client";

import Image from "next/image";
import userImage from "@/assets/user.jpg";
import { MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { recentActivities } from "../../constants/dashboard";

export function RecentActivity() {
  return (
    <Card className="overflow-hidden rounded-2xl border border-[#E5E9EA] bg-white py-1 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-0 ">
        <CardTitle className="font-(--font-urbanist) text-base font-bold text-zinc-900 p-0 m-0">
          Recent Activity
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 -mr-2 -mt-1 hover:bg-zinc-100"
          aria-label="More options"
        >
          <MoreVertical className="h-4 w-4 text-zinc-600" />
        </Button>
      </CardHeader>
      <CardContent className="py-2 ">
        <p className="mb-4 font-(--font-urbanist) text-sm font-normal text-zinc-900">
          Today
        </p>
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px bg-zinc-200"
            style={{ transform: "translateX(-50%)" }}
          />
          <div className="space-y-2">
            {recentActivities.map(({ user, action, time }) => (
              <div key={`${user}-${time}`} className="relative flex items-start gap-4">
                <div className="relative z-10 h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white bg-zinc-200">
                  <Image
                    src={userImage}
                    alt={user}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="font-(--font-urbanist) text-sm text-zinc-900">
                    <span className="font-semibold">{user}</span>{" "}
                    <span className="font-normal">{action}</span>
                  </p>
                  <p className="mt-1 font-(--font-urbanist) text-xs font-normal text-zinc-500">
                    {time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
