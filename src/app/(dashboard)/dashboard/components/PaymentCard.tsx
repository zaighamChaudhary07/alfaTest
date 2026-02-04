"use client";

import Image from "next/image";
import cardImage from "@/assets/card.png";

export function PaymentCard() {
  return (
    <div className="relative h-[372px] w-[283px] max-w-full overflow-hidden rounded-xl">
      <Image
        src={cardImage}
        alt="Alfa payment card"
        className="h-full w-full object-contain"
        priority
      />
    </div>
  );
}
